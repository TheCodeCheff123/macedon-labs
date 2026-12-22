/**
 * Article model shared by the Blog and Breach to Patch.
 * Text supports **bold**, `inline code` and [links](https://example.com).
 */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h2'; text: string }
  | { t: 'h3'; text: string }
  | { t: 'ul'; items: string[] }
  | { t: 'ol'; items: string[]; /** first number, default 1 */ start?: number }
  | { t: 'quote'; text: string }
  | { t: 'callout'; title: string; text: string; tone?: 'tip' | 'warn' }
  | { t: 'code'; text: string }
  | { t: 'image'; src: string; alt: string; caption?: string }
  | { t: 'table'; head: string[]; rows: string[][] }
  /** Side-by-side "what happens without / with" timeline */
  | { t: 'timeline'; labels: [string, string]; items: { when: string; title: string; without: string; with: string }[] }
  /** Links to the other parts of a series */
  | { t: 'series' }

export type Cover = {
  /** Big word or number shown on the cover */
  glyph: string
  /** Gradient start / end */
  from: string
  to: string
  /** Pattern drawn behind the glyph */
  pattern: 'dots' | 'grid' | 'rings' | 'lines' | 'waves'
}

export type Article = {
  slug: string
  title: string
  excerpt: string
  category: string
  /** ISO date */
  date: string
  cover: Cover
  blocks: Block[]
  featured?: boolean
  /** Kept out of the site until it is published */
  draft?: boolean
  /** Optional artwork used instead of the generated cover */
  image?: string
  /** Part of a multi-article series */
  series?: { id: string; part: number }
}

/** Everything that isn't a draft, newest first. */
export const published = (list: Article[]) => list.filter((a) => !a.draft).sort((a, b) => b.date.localeCompare(a.date))

export type Collection = 'blog' | 'security'

export const collectionPath: Record<Collection, string> = {
  blog: '/blog',
  security: '/breach-to-patch',
}

export const collectionName: Record<Collection, string> = {
  blog: 'Blog',
  security: 'Breach to Patch',
}

const blockText = (b: Block): string => {
  switch (b.t) {
    case 'ul':
    case 'ol':
      return b.items.join(' ')
    case 'callout':
      return `${b.title} ${b.text}`
    case 'table':
      return [...b.head, ...b.rows.flat()].join(' ')
    case 'timeline':
      return b.items.map((i) => `${i.title} ${i.without} ${i.with}`).join(' ')
    case 'image':
      return b.caption ?? ''
    case 'series':
      return ''
    default:
      return b.text
  }
}

/** Minutes to read at ~220 words per minute. */
export function readTime(a: Article) {
  const words = a.blocks.map(blockText).join(' ').replace(/\]\([^)]*\)/g, ']').split(/\s+/).length
  return Math.max(2, Math.round(words / 220))
}

export function formatDate(iso: string) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\*\*|`/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
