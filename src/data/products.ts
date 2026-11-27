const file = (f: string) => `${import.meta.env.BASE_URL}products/${f}`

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

export const products: Product[] = [
  {
    slug: 'chop',
    name: 'Chop',
    status: 'live',
    url: 'https://usechop.xyz',
    tagline: 'Split bills and pool money in seconds. Just send a link.',
    summary:
      'Chop takes the awkwardness out of group money. Create a session, drop the link in your WhatsApp group, and everyone pays their exact share — no app download, no chasing.',
    accent: '#FF6B00',
    tint: '#FFF1E6',
    problem:
      'Every group chat has the same story. Someone pays for dinner, then spends the next week scrolling back through messages, working out who had what, and sending polite-then-not-so-polite reminders. Money between friends shouldn’t cost you friendships.',
    steps: [
      { title: 'Create a session', text: 'Pick a mode — Food, Fund Pool or Expense Split — and add the total or the items.' },
      { title: 'Share the link', text: 'Copy your Chop link and paste it straight into your WhatsApp group or chat.' },
      { title: 'Everyone settles up', text: 'Friends open the link, pick their share and pay. You see who’s paid in real time.' },
    ],
    features: [
      { title: 'Zero app install', text: 'Runs in any browser on desktop or mobile. Friends only need the link.' },
      { title: 'Made for WhatsApp', text: 'Links show clean preview cards right inside your chats.' },
      { title: 'Real-time status', text: 'Green for paid, red for still owing — no more guessing or scrolling.' },
      { title: 'Three ways to Chop', text: 'Chop Food for group orders, Chop In to pool funds, Chop Bill to split a total.' },
    ],
    sdgs: [
      {
        goal: 8,
        how: 'Makes everyday digital payments simpler and more accessible — supporting wider access to financial services for individuals and small groups.',
      },
      {
        goal: 10,
        how: 'No app, no account, works on any phone with a browser — so nobody is left out of the group because of the device they own.',
      },
    ],
    gallery: [
      { src: file('chop-1.webp'), alt: 'Chop homepage: split bills and pool funds in seconds', kind: 'desktop' },
      { src: file('chop-2.webp'), alt: 'How Chop works: from “who’s paying?” to paid in three steps', kind: 'desktop' },
      { src: file('chop-3.webp'), alt: 'Choosing a Chop mode: Food, Chop In or Chop Bill', kind: 'desktop' },
      { src: file('chop-mobile.webp'), alt: 'Chop on a phone', kind: 'mobile' },
    ],
    facts: [
      { label: 'Status', value: 'Live' },
      { label: 'Platform', value: 'Web — works in any browser' },
      { label: 'Built for', value: 'Friends, teams, families, group chats' },
    ],
  },
  {
    slug: 'hoverai',
    name: 'HoverAI',
    status: 'almost',
    url: 'https://hover-ai-iota.vercel.app',
    tagline: 'Talk to your screen the way you actually talk.',
    summary:
      'A voice assistant for African creators. Ask for help in any mix of Yorùbá, Pidgin, Igbo, Hausa and English — HoverAI sees your screen and points a glowing beacon at the exact button you need.',
    accent: '#5B4BFF',
    tint: '#0B0B12',
    dark: true,
    problem:
      'Most software help assumes you think in one language and already know the name of every menu. Millions of creators switch languages mid-sentence every day — and end up with tutorials that don’t fit and tools that feel harder than they really are.',
    steps: [
      { title: 'Ask, your way', text: 'Hit the shortcut and ask in whatever mix of languages feels natural. Nothing to memorise.' },
      { title: 'HoverAI reads your screen', text: 'It matches what you want to what’s actually open — the app, the panel, the state you’re in.' },
      { title: 'Follow the beacon', text: 'A glowing marker walks you to the right button, step by step, until the task is done.' },
    ],
    features: [
      { title: 'Code-switched voice', text: 'Start in English, finish in Yorùbá. HoverAI keeps up without you picking a “mode”.' },
      { title: 'Live screen context', text: 'It sees the app you’re actually in — not a generic script it hopes applies.' },
      { title: 'On-screen guidance', text: 'Shows instead of tells: a beacon lands right on the thing to click.' },
      { title: 'Private by default', text: 'Screen and voice are used for the task at hand, and don’t leave your device without your say-so.' },
    ],
    sdgs: [
      {
        goal: 4,
        how: 'Helps people learn professional creative and technical tools in their own words — building digital skills without a language barrier.',
      },
      {
        goal: 8,
        how: 'Lets creators get unstuck faster and do more paid work with the tools they already use.',
      },
      {
        goal: 10,
        how: 'Brings African languages into everyday software, so understanding technology doesn’t depend on speaking “textbook” English.',
      },
    ],
    gallery: [
      { src: file('hoverai-1.webp'), alt: 'HoverAI homepage: talk to your screen the way you actually talk', kind: 'desktop' },
      { src: file('hoverai-2.webp'), alt: 'HoverAI features: built for how creators actually speak', kind: 'desktop' },
      { src: file('hoverai-3.webp'), alt: 'How HoverAI works, in three beats', kind: 'desktop' },
      { src: file('hoverai-mobile.webp'), alt: 'HoverAI on a phone', kind: 'mobile' },
    ],
    facts: [
      { label: 'Status', value: 'Almost shipped' },
      { label: 'Languages', value: 'Pidgin, Yorùbá, Igbo, Hausa, English' },
      { label: 'Built for', value: 'Designers, editors, developers and creators' },
    ],
  },
  {
    // TODO: replace with Tappi's real description, SDGs and screenshots.
    slug: 'tappi',
    name: 'Tappi',
    status: 'building',
    tagline: 'Something new is taking shape in the lab.',
    summary: 'We’re deep in the build right now. More soon — and if you’re curious, ask us about it.',
    accent: '#2563EB',
    tint: '#EAF1FE',
  },
  {
    // TODO: replace with Mamtrack's real description, SDGs and screenshots.
    slug: 'mamtrack',
    name: 'Mamtrack',
    status: 'building',
    tagline: 'Being built with care, one release at a time.',
    summary: 'Still under wraps while we get it right. Follow along — we’ll share the story when it’s ready.',
    accent: '#FF6682',
    tint: '#FFF0F3',
  },
]
