/**
 * The server side of /studio. Cloudflare Pages runs this on the same project as the site.
 * It checks the password, then reads and saves content as commits in the GitHub repo,
 * which makes Cloudflare rebuild and publish the site.
 *
 * Set in Cloudflare (Settings → Variables and Secrets), never in this repo:
 *   STUDIO_PASSWORD  the password for /studio
 *   GITHUB_TOKEN     a fine-grained token for this one repo, with Contents: Read and write
 */
import { checkCollection, fileOf, isCollection, type CollectionId } from '../../../src/studio/schema'

type Env = {
  STUDIO_PASSWORD?: string
  GITHUB_TOKEN?: string
  /** Optional: "owner/name", branch and API address */
  GITHUB_REPO?: string
  GITHUB_BRANCH?: string
  GITHUB_API?: string
}
type Context = { request: Request; env: Env; params: { action?: string[] } }

const COOKIE = 'studio'
const HOURS = 12
const MAX_UPLOAD = 6 * 1024 * 1024
const ids: CollectionId[] = ['blog', 'security', 'products', 'work', 'images']

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-robots-tag': 'noindex', ...headers } })

/** A problem worth showing to the person using the studio. */
class Problem extends Error {
  constructor(
    message: string,
    readonly status = 400,
  ) {
    super(message)
  }
}

/* ---------- Signing in ---------- */

const bytes = (s: string) => new TextEncoder().encode(s)
const hex = (b: ArrayBuffer) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('')

async function sign(env: Env, value: string) {
  // Both secrets are part of the key, so changing either one signs everybody out.
  const key = await crypto.subtle.importKey('raw', bytes(`${env.STUDIO_PASSWORD}\n${env.GITHUB_TOKEN}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return hex(await crypto.subtle.sign('HMAC', key, bytes(value)))
}

/** Compares without revealing, through timing, how much of a guess was right. */
function same(a: string, b: string) {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return diff === 0
}

async function signedIn(request: Request, env: Env) {
  const value = request.headers.get('cookie')?.match(/(?:^|;\s*)studio=(\d+)\.([0-9a-f]{64})/)
  return !!value && Number(value[1]) > Date.now() && same(value[2], await sign(env, `session:${value[1]}`))
}

const cookie = (value: string, seconds: number) => `${COOKIE}=${value}; Path=/api/studio; Max-Age=${seconds}; HttpOnly; Secure; SameSite=Strict`

async function login(request: Request, env: Env) {
  const { password } = (await request.json()) as { password?: unknown }
  const ok = typeof password === 'string' && same(await sign(env, `password:${password}`), await sign(env, `password:${env.STUDIO_PASSWORD}`))
  if (!ok) {
    await new Promise((r) => setTimeout(r, 800))
    throw new Problem('That password isn’t right.', 401)
  }
  const until = Date.now() + HOURS * 3600_000
  return json({ ok: true }, 200, { 'set-cookie': cookie(`${until}.${await sign(env, `session:${until}`)}`, HOURS * 3600) })
}

/* ---------- GitHub ---------- */

type Blob = { oid: string; text: string | null; isTruncated: boolean } | null

async function github<T>(env: Env, query: string, variables: Item): Promise<T> {
  const res = await fetch(env.GITHUB_API || 'https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.GITHUB_TOKEN}`, 'content-type': 'application/json', 'user-agent': 'macedonlabs-studio' },
    body: JSON.stringify({ query, variables }),
  })
  if (res.status === 401) throw new Problem('GitHub rejected the token. It may have expired. Create a new one and update GITHUB_TOKEN in Cloudflare.', 502)
  if (!res.ok) throw new Problem(`GitHub isn’t responding properly (${res.status}). Try again in a minute.`, 502)
  const out = (await res.json()) as { data?: T; errors?: { message: string; type?: string }[] }
  if (out.errors?.length || !out.data) {
    const e = out.errors?.[0]
    console.error('github', JSON.stringify(out.errors))
    if (e?.type === 'STALE_DATA' || /expected branch to point to/i.test(e?.message ?? '')) throw new Problem('Someone else saved at the same moment. Try again.', 409)
    if (e?.type === 'FORBIDDEN' || /not accessible/i.test(e?.message ?? '')) throw new Problem('The GitHub token can’t save to this repo. It needs “Contents: Read and write”.', 502)
    throw new Problem('GitHub didn’t accept that. Try again in a minute.', 502)
  }
  return out.data
}
type Item = Record<string, unknown>

const repoOf = (env: Env) => env.GITHUB_REPO || 'TheCodeCheff123/macedon-labs'
const branchOf = (env: Env) => env.GITHUB_BRANCH || 'main'

async function readAll(env: Env) {
  const [owner, name] = repoOf(env).split('/')
  const files = ids.map((id) => `${id}: object(expression: "${branchOf(env)}:${fileOf(id)}") { ... on Blob { oid text isTruncated } }`).join('\n')
  const data = await github<{ repository: ({ ref: { target: { oid: string } } | null } & Record<CollectionId, Blob>) | null }>(
    env,
    `query($owner: String!, $name: String!, $ref: String!) { repository(owner: $owner, name: $name) { ref(qualifiedName: $ref) { target { oid } } ${files} } }`,
    { owner, name, ref: `refs/heads/${branchOf(env)}` },
  )
  const repo = data.repository
  if (!repo?.ref) throw new Problem('The GitHub token can’t see this repo. Check that it was given access to it.', 502)
  const content = {} as Record<CollectionId, { sha: string; data: unknown }>
  for (const id of ids) {
    const blob = repo[id]
    if (!blob?.text || blob.isTruncated) throw new Problem(`${fileOf(id)} is missing from the repo or too large to edit here.`, 502)
    content[id] = { sha: blob.oid, data: JSON.parse(blob.text) }
  }
  return { head: repo.ref.target.oid, content }
}

/* ---------- Saving ---------- */

const toBase64 = (b: Uint8Array) => {
  let s = ''
  for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000))
  return btoa(s)
}

/** The file's real type, from its first bytes. SVG is left out on purpose: it can carry scripts. */
function imageType(base64: string) {
  const start = atob(base64.slice(0, 24))
  if (start.startsWith('\x89PNG')) return 'png'
  if (start.startsWith('\xff\xd8\xff')) return 'jpg'
  if (start.startsWith('GIF8')) return 'gif'
  if (start.startsWith('RIFF') && start.slice(8, 12) === 'WEBP') return 'webp'
}

async function save(request: Request, env: Env) {
  const body = (await request.json()) as { collection?: unknown; sha?: unknown; data?: unknown; uploads?: unknown; message?: unknown }
  const id = body.collection
  if (!isCollection(id)) throw new Problem('Unknown section.')

  const { head, content } = await readAll(env)
  if (content[id].sha !== body.sha) throw new Problem('This section was changed somewhere else after you opened it. Copy anything you need, then reload the page.', 409)
  const wrong = checkCollection(id, body.data, content[id].data)
  if (wrong) throw new Problem(wrong)

  const uploads = Array.isArray(body.uploads) ? (body.uploads as { path?: unknown; base64?: unknown }[]) : []
  if (uploads.length > 30) throw new Problem('Upload up to 30 images at a time.')
  const additions = [{ path: fileOf(id), contents: toBase64(bytes(JSON.stringify(body.data, null, 2) + '\n')) }]
  for (const u of uploads) {
    const ext = typeof u.path === 'string' ? u.path.match(/^\/uploads\/[a-z0-9][a-z0-9-]*\.(webp|png|jpg|gif)$/)?.[1] : undefined
    if (!ext || typeof u.base64 !== 'string' || !/^[A-Za-z0-9+/]+=*$/.test(u.base64)) throw new Problem('One of the images couldn’t be read.')
    if (u.base64.length * 0.75 > MAX_UPLOAD) throw new Problem('One of the images is larger than 6 MB.')
    if (imageType(u.base64) !== ext) throw new Problem('Images must be WebP, PNG, JPG or GIF.')
    additions.push({ path: `public${u.path}`, contents: u.base64 })
  }

  const headline = (typeof body.message === 'string' ? body.message : '').replace(/\s+/g, ' ').trim().slice(0, 100) || `Update ${id}`
  await github(env, 'mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }', {
    input: {
      branch: { repositoryNameWithOwner: repoOf(env), branchName: branchOf(env) },
      expectedHeadOid: head,
      message: { headline: `Studio: ${headline}` },
      fileChanges: { additions },
    },
  })
  return json({ sha: await blobSha(JSON.stringify(body.data, null, 2) + '\n') })
}

/** The id Git gives this file, so the next save knows what it's replacing. */
async function blobSha(text: string) {
  const data = bytes(text)
  const head = bytes(`blob ${data.length}\0`)
  const all = new Uint8Array(head.length + data.length)
  all.set(head)
  all.set(data, head.length)
  return hex(await crypto.subtle.digest('SHA-1', all))
}

/* ---------- Routes ---------- */

export async function onRequest({ request, env, params }: Context): Promise<Response> {
  const route = `${request.method} ${params.action?.join('/') ?? ''}`
  try {
    const ready = !!env.STUDIO_PASSWORD && !!env.GITHUB_TOKEN
    if (route === 'GET session') return json({ ready, signedIn: ready && (await signedIn(request, env)) })
    if (!ready) throw new Problem('The studio isn’t connected yet.', 503)
    // Only the studio's own page may change anything.
    if (request.method !== 'GET' && request.headers.get('origin') !== new URL(request.url).origin) throw new Problem('That request didn’t come from the studio.', 403)
    if (route === 'POST login') return await login(request, env)
    if (route === 'POST logout') return json({ ok: true }, 200, { 'set-cookie': cookie('', 0) })
    if (!(await signedIn(request, env))) throw new Problem('You’ve been signed out. Sign in again to continue.', 401)
    if (route === 'GET content') return json((await readAll(env)).content)
    if (route === 'POST save') return await save(request, env)
    throw new Problem('Not found.', 404)
  } catch (e) {
    if (e instanceof Problem) return json({ error: e.message }, e.status)
    if (e instanceof SyntaxError) return json({ error: 'That request couldn’t be read.' }, 400)
    console.error(e)
    return json({ error: 'Something went wrong. Try again in a minute.' }, 500)
  }
}
