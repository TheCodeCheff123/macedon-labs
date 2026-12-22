import content from '../../content/work.json'

export type Shot = { src: string; alt: string }

export type CaseStudy = {
  slug: string
  name: string
  /** Headline used on the work page and at the top of the case study */
  title: string
  summary: string
  url: string
  year: string
  category: 'Product' | 'Web'
  tags: string[]
  /** Brand colour of the project, and the soft background behind its screenshots */
  accent: string
  tint: string
  /** Set when the tint is dark, so text and frames on top of it turn light */
  dark?: boolean
  cover: Shot
  mobile: Shot
  facts: { label: string; value: string }[]
  challenge: string
  context: string
  goals: string[]
  process: { title: string; text: string }[]
  decisions: { title: string; text: string; shot: Shot }[]
  identity: { text: string; palette: { name: string; hex: string }[]; type: { name: string; use: string }[] }
  engineering: { title: string; text: string }[]
  outcome: { text: string; stats: { value: string; label: string }[]; next: string }
}

/** Case studies live in content/work.json, edited in the studio. */
export const caseStudies = content as unknown as CaseStudy[]
