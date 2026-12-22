import content from '../../content/products.json'

/** UN Sustainable Development Goals, with their official colours. */
export const SDG = {
  3: { name: 'Good Health & Well-being', color: '#4C9F38' },
  4: { name: 'Quality Education', color: '#C5192D' },
  5: { name: 'Gender Equality', color: '#FF3A21' },
  8: { name: 'Decent Work & Economic Growth', color: '#A21942' },
  9: { name: 'Industry, Innovation & Infrastructure', color: '#FD6925' },
  10: { name: 'Reduced Inequalities', color: '#DD1367' },
} as const
export type SdgNumber = keyof typeof SDG

export type ProductStatus = 'live' | 'almost' | 'building'
export const statusLabel: Record<ProductStatus, string> = {
  live: 'Live',
  almost: 'Almost shipped',
  building: 'In progress',
}

export type Product = {
  slug: string
  name: string
  status: ProductStatus
  url?: string
  tagline: string
  /** Short description for cards */
  summary: string
  /** Brand colour of the product, used for its tinted backgrounds */
  accent: string
  tint: string
  dark?: boolean
  /** Longer content for the product page */
  problem?: string
  steps?: { title: string; text: string }[]
  features?: { title: string; text: string }[]
  sdgs?: { goal: SdgNumber; how: string }[]
  gallery?: { src: string; alt: string; kind: 'desktop' | 'mobile' }[]
  facts?: { label: string; value: string }[]
}

/** Products live in content/products.json, edited in the studio. */
export const products = content as unknown as Product[]
