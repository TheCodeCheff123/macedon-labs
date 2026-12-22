import type { CollectionId, Item } from './schema'

export type Content = Record<CollectionId, { sha: string; data: unknown }>

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}

export async function api<T>(action: string, body?: unknown): Promise<T> {
  let res: Response
  try {
    res = await fetch(`/api/studio/${action}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: body === undefined ? undefined : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError('Couldn’t reach the server. Check your connection and try again.', 0)
  }
  const out = await res.json().catch(() => null)
  if (!res.ok || !out) throw new ApiError((out as { error?: string } | null)?.error ?? 'The studio’s server isn’t running here.', res.status)
  return out as T
}

/* ---------- Images ---------- */

/** Images chosen but not saved yet, by the address they will have on the site. */
const pending = new Map<string, { base64: string; preview: string }>()

/** Where to show an image from: this browser's copy if it was just added, otherwise the site. */
export const previewOf = (src: string) => pending.get(src)?.preview ?? src

const MAX_SIDE = 2000

const toBase64 = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(String(r.result).split(',')[1])
    r.onerror = () => reject(new Error('unreadable'))
    r.readAsDataURL(blob)
  })

/** Shrinks a picture to a sensible size for the web and returns the address it will have. */
export async function addImage(file: File): Promise<string> {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) throw new Error('Use a PNG, JPG, WebP or GIF image.')
  let blob: Blob = file
  if (file.type !== 'image/gif') {
    const bitmap = await createImageBitmap(file).catch(() => {
      throw new Error('That image couldn’t be opened. Try saving it again as a PNG or JPG.')
    })
    const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const encode = (type: string) => new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.88))
    let out = await encode('image/webp')
    // Some browsers can't write WebP and hand back a PNG, which is huge for photos.
    if (out?.type !== 'image/webp' && file.type === 'image/jpeg') out = await encode('image/jpeg')
    if (out && (scale < 1 || out.size < file.size)) blob = out
  }
  if (blob.size > 6 * 1024 * 1024) throw new Error('That image is larger than 6 MB. Try a smaller one.')
  const ext = { 'image/webp': 'webp', 'image/jpeg': 'jpg', 'image/gif': 'gif', 'image/png': 'png' }[blob.type]
  const name = file.name.replace(/\.[^.]*$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40)
  const src = `/uploads/${name || 'image'}-${crypto.randomUUID().slice(0, 8)}.${ext}`
  pending.set(src, { base64: await toBase64(blob), preview: URL.createObjectURL(blob) })
  return src
}

const uploaded = new Set<string>()

/** Saves one section, together with any new images it uses. Returns its new version id. */
export async function saveCollection(id: CollectionId, sha: string, data: unknown, message: string) {
  const text = JSON.stringify(data)
  const news = [...pending].filter(([path]) => !uploaded.has(path) && text.includes(`"${path}"`))
  const out = await api<{ sha: string }>('save', { collection: id, sha, data, message, uploads: news.map(([path, p]) => ({ path, base64: p.base64 })) })
  news.forEach(([path]) => uploaded.add(path))
  return out.sha
}

/** Swaps in this browser's copies, so a preview can show images that aren't on the site yet. */
export const withPreviews = (blocks: Item[]) => blocks.map((b) => (b.t === 'image' ? { ...b, src: previewOf(String(b.src)) } : b))
