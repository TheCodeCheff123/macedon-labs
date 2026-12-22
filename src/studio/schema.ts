/**
 * What can be edited in /studio, and the rules each entry must meet.
 * The editor builds its forms from this, and the server checks every save against it,
 * so an edit that would break the site never reaches it.
 */

export type FieldType = 'text' | 'area' | 'rich' | 'slug' | 'date' | 'color' | 'image' | 'url' | 'bool' | 'select' | 'lines' | 'list' | 'group' | 'table' | 'blocks'

export type Field = {
  key: string
  label: string
  type: FieldType
  required?: boolean
  help?: string
  /** Sits next to its neighbour on wide screens */
  half?: boolean
  options?: { value: string | number; label: string }[]
  /** For "list" and "group" */
  fields?: Field[]
  /** For "list": what one entry is called */
  item?: string
  /** For "lines": exact number of lines needed */
  count?: number
}

export type Item = Record<string, unknown>
export type CollectionId = 'blog' | 'security' | 'products' | 'work' | 'images'

const text = (key: string, label: string, more: Partial<Field> = {}): Field => ({ key, label, type: 'text', required: true, ...more })
const area = (key: string, label: string, more: Partial<Field> = {}): Field => ({ key, label, type: 'area', required: true, ...more })
const color = (key: string, label: string): Field => ({ key, label, type: 'color', required: true, half: true })
const titleText = (item: string, key: string, label: string, required = false): Field => ({
  key,
  label,
  type: 'list',
  item,
  required,
  fields: [text('title', 'Title'), area('text', 'Text')],
})
const facts = (required = false): Field => ({
  key: 'facts',
  label: 'Quick facts',
  type: 'list',
  item: 'fact',
  required,
  fields: [text('label', 'Label', { half: true }), text('value', 'Value', { half: true })],
})
const shot = (key: string, label: string): Field => ({
  key,
  label,
  type: 'group',
  required: true,
  fields: [{ key: 'src', label: 'Image', type: 'image', required: true }, text('alt', 'Describe the image', { help: 'Read aloud to people who can’t see it.' })],
})

/* ---------- Article sections ---------- */

const formatting = 'You can use **bold**, `code` and [link text](https://address).'
const rich = (key: string, label: string): Field => ({ key, label, type: 'rich', required: true })

export const BLOCKS: Record<string, { label: string; fields: Field[]; empty: Item }> = {
  p: { label: 'Paragraph', fields: [{ ...rich('text', 'Text'), help: formatting }], empty: { t: 'p', text: '' } },
  h2: { label: 'Heading', fields: [text('text', 'Heading')], empty: { t: 'h2', text: '' } },
  h3: { label: 'Small heading', fields: [text('text', 'Small heading')], empty: { t: 'h3', text: '' } },
  ul: { label: 'Bullet list', fields: [{ key: 'items', label: 'One point per line', type: 'lines', required: true }], empty: { t: 'ul', items: [] } },
  ol: { label: 'Numbered list', fields: [{ key: 'items', label: 'One step per line', type: 'lines', required: true }], empty: { t: 'ol', items: [] } },
  image: {
    label: 'Image',
    fields: [{ key: 'src', label: 'Image', type: 'image', required: true }, text('alt', 'Describe the image'), text('caption', 'Caption', { required: false })],
    empty: { t: 'image', src: '', alt: '' },
  },
  quote: { label: 'Quote', fields: [rich('text', 'Quote')], empty: { t: 'quote', text: '' } },
  callout: {
    label: 'Highlight box',
    fields: [
      text('title', 'Title', { half: true }),
      { key: 'tone', label: 'Style', type: 'select', half: true, options: [{ value: 'tip', label: 'Tip (purple)' }, { value: 'warn', label: 'Warning (yellow)' }] },
      rich('text', 'Text'),
    ],
    empty: { t: 'callout', title: '', text: '', tone: 'tip' },
  },
  table: { label: 'Table', fields: [{ key: 'table', label: 'Table', type: 'table', required: true }], empty: { t: 'table', head: ['', ''], rows: [['', '']] } },
  timeline: {
    label: 'Comparison timeline',
    fields: [
      { key: 'labels', label: 'The two column titles, one per line', type: 'lines', required: true, count: 2 },
      {
        key: 'items',
        label: 'Moments',
        type: 'list',
        item: 'moment',
        required: true,
        fields: [text('when', 'When', { half: true }), text('title', 'Title', { half: true }), area('without', 'First column'), area('with', 'Second column')],
      },
    ],
    empty: { t: 'timeline', labels: ['', ''], items: [] },
  },
  code: { label: 'Code', fields: [area('text', 'Code')], empty: { t: 'code', text: '' } },
  series: { label: 'Series links', fields: [], empty: { t: 'series' } },
}

const article: Field[] = [
  text('title', 'Title'),
  area('excerpt', 'Summary', { help: 'Shown on cards, in search results and when the post is shared.' }),
  { key: 'category', label: 'Category', type: 'text', required: true, half: true },
  { key: 'date', label: 'Date', type: 'date', required: true, half: true },
  { key: 'slug', label: 'Web address', type: 'slug', required: true, help: 'Changing this on a published post breaks links people already have.' },
  { key: 'image', label: 'Cover image', type: 'image', help: 'Leave empty to use the coloured cover below.' },
  {
    key: 'cover',
    label: 'Coloured cover',
    type: 'group',
    required: true,
    fields: [
      text('glyph', 'Big letters or number', { half: true }),
      {
        key: 'pattern',
        label: 'Pattern',
        type: 'select',
        required: true,
        half: true,
        options: ['dots', 'grid', 'rings', 'lines', 'waves'].map((v) => ({ value: v, label: v[0].toUpperCase() + v.slice(1) })),
      },
      color('from', 'First colour'),
      color('to', 'Second colour'),
    ],
  },
]
const body: Field = { key: 'blocks', label: 'The post', type: 'blocks', required: true }

const sdgs = [3, 4, 5, 8, 9, 10]
const sdgNames = ['Good Health & Well-being', 'Quality Education', 'Gender Equality', 'Decent Work & Economic Growth', 'Industry, Innovation & Infrastructure', 'Reduced Inequalities']

export type Collection = {
  id: CollectionId
  label: string
  one: string
  /** Where entries appear on the site */
  path: string
  file: string
  fields: Field[]
  /** People choose the order; otherwise it's newest first */
  ordered?: boolean
  empty: () => Item
}

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
const newArticle = (from: string, to: string, pattern: string) => (): Item => ({
  title: '',
  excerpt: '',
  category: '',
  date: today(),
  slug: '',
  cover: { glyph: '', from, to, pattern },
  blocks: [{ t: 'p', text: '' }],
})

export const COLLECTIONS: Record<Exclude<CollectionId, 'images'>, Collection> = {
  blog: {
    id: 'blog',
    label: 'Blog',
    one: 'post',
    path: '/blog',
    file: 'content/blog.json',
    fields: [...article, { key: 'featured', label: 'Feature this at the top of the blog', type: 'bool' }, body],
    empty: newArticle('#9638f5', '#4f46e5', 'dots'),
  },
  security: {
    id: 'security',
    label: 'Breach to Patch',
    one: 'security post',
    path: '/breach-to-patch',
    file: 'content/security.json',
    fields: [...article, body],
    empty: newArticle('#0a0a0a', '#9638f5', 'grid'),
  },
  products: {
    id: 'products',
    label: 'Products',
    one: 'product',
    path: '/products',
    file: 'content/products.json',
    ordered: true,
    fields: [
      text('name', 'Name', { half: true }),
      {
        key: 'status',
        label: 'Status',
        type: 'select',
        required: true,
        half: true,
        options: [
          { value: 'live', label: 'Live' },
          { value: 'almost', label: 'Almost shipped' },
          { value: 'building', label: 'In progress' },
        ],
        help: '“In progress” shows a short teaser and hides the full page.',
      },
      text('tagline', 'Tagline'),
      area('summary', 'Summary'),
      { key: 'url', label: 'Live link', type: 'url', half: true },
      { key: 'slug', label: 'Web address', type: 'slug', required: true, half: true, help: 'Changing this breaks existing links.' },
      color('accent', 'Main colour'),
      color('tint', 'Background behind screenshots'),
      { key: 'dark', label: 'That background is dark', type: 'bool' },
      {
        key: 'gallery',
        label: 'Screenshots',
        type: 'list',
        item: 'screenshot',
        help: 'The first one is the main picture. Desktop: 2000 × 1250 works best. Phone: 780 × 1688.',
        fields: [
          { key: 'src', label: 'Image', type: 'image', required: true },
          text('alt', 'Describe the image', { half: true }),
          { key: 'kind', label: 'Taken on', type: 'select', required: true, half: true, options: [{ value: 'desktop', label: 'Desktop' }, { value: 'mobile', label: 'Phone' }] },
        ],
      },
      area('problem', 'The problem it solves', { required: false }),
      titleText('step', 'steps', 'How it works'),
      titleText('feature', 'features', 'Features'),
      {
        key: 'sdgs',
        label: 'UN goals it supports',
        type: 'list',
        item: 'goal',
        fields: [{ key: 'goal', label: 'Goal', type: 'select', required: true, options: sdgs.map((v, i) => ({ value: v, label: `${v}. ${sdgNames[i]}` })) }, area('how', 'How it helps')],
      },
      facts(),
    ],
    empty: () => ({ name: '', status: 'building', tagline: '', summary: '', slug: '', accent: '#9638f5', tint: '#f3ebfe' }),
  },
  work: {
    id: 'work',
    label: 'Case studies',
    one: 'case study',
    path: '/work',
    file: 'content/work.json',
    ordered: true,
    fields: [
      text('name', 'Project name', { half: true }),
      { key: 'category', label: 'Type', type: 'select', required: true, half: true, options: [{ value: 'Product', label: 'Product' }, { value: 'Web', label: 'Web' }] },
      text('title', 'Headline'),
      area('summary', 'Summary'),
      { key: 'url', label: 'Live link', type: 'url', required: true, half: true },
      text('year', 'Year', { half: true }),
      { key: 'slug', label: 'Web address', type: 'slug', required: true, help: 'Changing this breaks existing links.' },
      { key: 'tags', label: 'Tags, one per line', type: 'lines', required: true },
      color('accent', 'Main colour'),
      color('tint', 'Background behind screenshots'),
      { key: 'dark', label: 'That background is dark', type: 'bool' },
      shot('cover', 'Main screenshot (2000 × 1250)'),
      shot('mobile', 'Phone screenshot (780 × 1688)'),
      facts(true),
      area('challenge', 'The challenge, in one sentence'),
      area('context', 'More about the challenge'),
      { key: 'goals', label: 'Goals, one per line', type: 'lines', required: true },
      titleText('step', 'process', 'How we approached it', true),
      {
        key: 'decisions',
        label: 'Key decisions',
        type: 'list',
        item: 'decision',
        required: true,
        fields: [text('title', 'Title'), area('text', 'Text'), shot('shot', 'Screenshot (2000 × 1250)')],
      },
      {
        key: 'identity',
        label: 'Look and feel',
        type: 'group',
        required: true,
        fields: [
          area('text', 'Text'),
          { key: 'palette', label: 'Colours', type: 'list', item: 'colour', required: true, fields: [text('name', 'Name', { half: true }), color('hex', 'Colour')] },
          { key: 'type', label: 'Fonts', type: 'list', item: 'font', required: true, fields: [text('name', 'Font', { half: true }), text('use', 'Used for', { half: true })] },
        ],
      },
      titleText('point', 'engineering', 'How it’s built', true),
      {
        key: 'outcome',
        label: 'Where it landed',
        type: 'group',
        required: true,
        fields: [
          area('text', 'Result'),
          area('next', 'What comes next'),
          { key: 'stats', label: 'Numbers', type: 'list', item: 'number', required: true, fields: [text('value', 'Number', { half: true }), text('label', 'What it counts', { half: true })] },
        ],
      },
    ],
    empty: () => ({
      name: '',
      category: 'Web',
      title: '',
      summary: '',
      url: '',
      year: String(new Date().getFullYear()),
      slug: '',
      tags: [],
      accent: '#9638f5',
      tint: '#f3ebfe',
      cover: { src: '', alt: '' },
      mobile: { src: '', alt: '' },
      facts: [],
      challenge: '',
      context: '',
      goals: [],
      process: [],
      decisions: [],
      identity: { text: '', palette: [], type: [] },
      engineering: [],
      outcome: { text: '', next: '', stats: [] },
    }),
  },
}

export const IMAGES_FILE = 'content/images.json'
export const fileOf = (id: CollectionId) => (id === 'images' ? IMAGES_FILE : COLLECTIONS[id].file)
export const isCollection = (id: unknown): id is CollectionId => id === 'images' || (typeof id === 'string' && Object.hasOwn(COLLECTIONS, id))

/* ---------- Rules ---------- */

/** Problems found, keyed by where they are, e.g. "gallery.0.src". */
export type Errors = Record<string, string>

const isObject = (v: unknown): v is Item => typeof v === 'object' && v !== null && !Array.isArray(v)
const imagePath = /^\/(?!\/)[\w./()-]+\.(webp|png|jpe?g|gif|svg)$/i

function checkField(f: Field, v: unknown, at: string, out: Errors) {
  const empty = v === undefined || v === '' || (Array.isArray(v) && v.length === 0)
  if (f.type !== 'table' && f.type !== 'group' && empty) {
    if (f.required) out[at] = f.type === 'image' ? 'Choose an image.' : f.type === 'list' || f.type === 'blocks' ? 'Add at least one.' : 'This can’t be empty.'
    return
  }
  const fail = (msg: string) => void (out[at] = msg)
  switch (f.type) {
    case 'bool':
      return typeof v === 'boolean' ? undefined : fail('Choose yes or no.')
    case 'select':
      return f.options!.some((o) => o.value === v) ? undefined : fail('Choose one of the options.')
    case 'lines':
      if (!Array.isArray(v) || v.some((x) => typeof x !== 'string' || !x.trim())) return fail('Each line needs some text.')
      return f.count && v.length !== f.count ? fail(`This needs exactly ${f.count} lines.`) : undefined
    case 'list':
      if (!Array.isArray(v)) return fail('This list is damaged.')
      return v.forEach((x, i) => (isObject(x) ? checkFields(f.fields!, x, `${at}.${i}.`, out) : fail('This list is damaged.')))
    case 'group':
      return isObject(v) ? checkFields(f.fields!, v, `${at}.`, out) : fail('This part is missing.')
    case 'blocks':
      if (!Array.isArray(v)) return fail('This list is damaged.')
      return v.forEach((b, i) => {
        const kind = isObject(b) && typeof b.t === 'string' && Object.hasOwn(BLOCKS, b.t) ? BLOCKS[b.t] : undefined
        if (!kind) return void (out[`${at}.${i}`] = 'Unknown section type.')
        checkFields(kind.fields, b, `${at}.${i}.`, out)
      })
    case 'table':
      return
  }
  if (typeof v !== 'string') return fail('This should be text.')
  if (!v.trim()) return f.required ? fail('This can’t be empty.') : undefined
  if (f.type === 'slug' && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)) fail('Use small letters, numbers and single dashes, like my-new-post.')
  if (f.type === 'date' && !(/^\d{4}-\d{2}-\d{2}$/.test(v) && new Date(`${v}T12:00:00Z`).toISOString?.().startsWith(v))) fail('Choose a date.')
  if (f.type === 'color' && !/^#[0-9a-f]{6}$/i.test(v)) fail('Use a colour code like #9638f5.')
  if (f.type === 'image' && (!imagePath.test(v) || v.includes('..'))) fail('Upload an image.')
  if (f.type === 'url' && !/^https?:\/\/[^\s"'<>]+$/i.test(v)) fail('Use a full address starting with https://')
}

export function checkFields(fields: Field[], item: Item, at = '', out: Errors = {}): Errors {
  for (const f of fields) {
    if (f.type === 'table') {
      const { head, rows } = item as { head: unknown; rows: unknown }
      const cells = (r: unknown): r is string[] => Array.isArray(r) && r.every((c) => typeof c === 'string')
      if (!cells(head) || !head.length || head.some((h) => !h.trim())) out[at + f.key] = 'Every column needs a title.'
      else if (new Set(head).size !== head.length) out[at + f.key] = 'Give each column a different title.'
      else if (!Array.isArray(rows) || !rows.length || rows.some((r) => !cells(r) || r.length !== head.length)) out[at + f.key] = 'Every row needs the same number of columns.'
    } else checkField(f, item[f.key], at + f.key, out)
  }
  return out
}

/** Checks a whole collection. Returns the first problem in plain words, or null when it's safe to publish. */
export function checkCollection(id: CollectionId, data: unknown, original?: unknown): string | null {
  if (id === 'images') {
    if (!isObject(data) || !isObject(original)) return 'The image list is damaged.'
    const keys = Object.keys(original)
    if (Object.keys(data).length !== keys.length) return 'The image list is incomplete.'
    for (const k of keys) {
      const v = data[k]
      if (!isObject(v) || typeof v.label !== 'string' || typeof v.where !== 'string') return 'The image list is damaged.'
      if (typeof v.src !== 'string' || !imagePath.test(v.src) || v.src.includes('..')) return `${v.label}: choose an image.`
    }
    return null
  }
  const c = COLLECTIONS[id]
  if (!Array.isArray(data)) return 'The list is damaged.'
  const slugs = new Set<unknown>()
  for (const item of data) {
    if (!isObject(item)) return 'One entry is damaged.'
    const name = String(item.title || item.name || 'Untitled')
    if (slugs.has(item.slug)) return `Two entries use the web address “${item.slug}”. Change one of them.`
    slugs.add(item.slug)
    if (item.draft !== undefined && typeof item.draft !== 'boolean') return `${name}: the draft setting is damaged.`
    const errors = item.draft ? draftErrors(item) : checkFields(c.fields, item)
    const first = Object.entries(errors)[0]
    if (first) return `${name}: ${first[0]}: ${first[1]}`
  }
  // The site can't be built with an empty section.
  const live = data.filter((x: Item) => !x.draft && !(id === 'security' && x.series))
  if (!live.length) return `Keep at least one published ${c.one}, so the page isn’t empty.`
  return null
}

/** Drafts can be unfinished. They only need a title and a usable address. */
export function draftErrors(item: Item): Errors {
  const out: Errors = {}
  checkField(text('title', 'Title'), item.title, 'title', out)
  checkField({ key: 'slug', label: '', type: 'slug', required: true }, item.slug, 'slug', out)
  return out
}

/** Trims text and drops empty optional fields, so the site can tell "not set" from "set". */
export function tidy(fields: Field[], item: Item): Item {
  const out: Item = { ...item }
  for (const f of fields) {
    const v = out[f.key]
    if (typeof v === 'string' && f.type !== 'area' && f.type !== 'rich') out[f.key] = v.trim()
    else if (typeof v === 'string') out[f.key] = v.trimEnd()
    if (f.type === 'lines' && Array.isArray(v)) out[f.key] = v.map((x) => String(x).trim()).filter(Boolean)
    if (f.type === 'list' && Array.isArray(v)) out[f.key] = v.map((x) => tidy(f.fields!, x as Item))
    if (f.type === 'group' && isObject(v)) out[f.key] = tidy(f.fields!, v)
    if (f.type === 'blocks' && Array.isArray(v)) out[f.key] = v.map((b) => tidy(BLOCKS[(b as Item).t as string]?.fields ?? [], b as Item))
    const now = out[f.key]
    if (!f.required && (now === '' || now === false || now === undefined || (Array.isArray(now) && !now.length))) delete out[f.key]
  }
  return out
}
