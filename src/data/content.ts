// Images are self-hosted in public/images.
const BASE = `/images`
export const asset = (path: string) => `${BASE}/${path}`

export const BRAND_NAME = 'MacedonLabs'

/** Every email on the site goes here. */
export const CONTACT_EMAIL = 'dannyalexandri@gmail.com'
/** mailto: link with an optional pre-filled subject. */
export const mailto = (subject?: string) =>
  `mailto:${CONTACT_EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`

export const socials = {
  instagram: 'https://www.instagram.com/macedonlabs',
  behance: 'https://www.behance.net/macedonlabs',
  linktree: 'https://linktr.ee/MacedonLabs',
}

/** MacedonLabs brand files live in public/brand. */
const brandFile = (f: string) => `/brand/${f}`
export const brand = {
  /** Purple icon + dark wordmark — for light backgrounds */
  logo: brandFile('logo-color.png'),
  /** Purple icon + white wordmark — for dark backgrounds */
  logoOnDark: brandFile('logo-color-on-dark.png'),
  logoWhite: brandFile('logo-white.png'),
  logoDark: brandFile('logo-dark.png'),
  icon: brandFile('icon.png'),
  /** Icon split in two so the rays can turn around the core */
  iconCore: brandFile('icon-core.png'),
  iconRays: brandFile('icon-rays.png'),
  iconWhite: brandFile('icon-white.png'),
  iconDark: brandFile('icon-dark.png'),
}

export const assets = {
  cube: asset('9b88e0807e-6a7c6824fb1995226c1577e7_Cube-1.webp'),
  heroBackground: asset('66ca9d98a2-6a7c6824fb1995226c15782a_Hero-Background.svg'),
  /** Workflow cards in flow order: Plan → Fit Check → Finalise → Review → Onboarding → Team → Design Begin */
  heroCards: [
    asset('d506742256-6a7c6824fb1995226c15782b_Card-1.svg'),
    asset('2d4c3b4347-6a7c6824fb1995226c15782c_Card-2.svg'),
    asset('a95e2cef77-6a7c6824fb1995226c15782d_Card-3-1-.svg'),
    asset('de6d873754-6a7c6824fb1995226c15782e_card-4.webp'),
    asset('8853a0ce46-6a7c6824fb1995226c15782f_card-5.svg'),
    asset('26ab7990ad-6a7c6824fb1995226c157830_card-6.webp'),
    asset('03863f36ba-6a7c6824fb1995226c157831_card-7.svg'),
  ],
  star: asset('6e0ecba3f9-6a7c6824fb1995226c15780f_Shape-3-1.webp'),
  glare: asset('de041bb851-6a7c6824fb1995226c15780b_Glare-1-1.webp'),
  loader: asset('cffaa90f46-6a7c6824fb1995226c157805_Loader-1.webp'),
  profile: asset('10ec7b5684-6a7c6824fb1995226c157802_Profile-1.webp'),
  flower: asset('659bceff1c-6a7c6824fb1995226c157803_Shape-17-1.webp'),
  molecule: asset('0bda77c757-6a7c6824fb1995226c1577eb_Shape-2-1.webp'),
  gear: asset('c97cc80c3c-6a7c6824fb1995226c1577ec_Shape-1-9.webp'),
  ctaGrid: asset('0f3836d638-6a7c6824fb1995226c1577ed_Frame-2147228151.svg'),
  clover: asset('d57f3bf38b-6a7c6824fb1995226c1577ea_Shape-18-1.webp'),
}

/**
 * Logos of companies you've worked with (files in public/images, e.g. asset('acme.svg')).
 * The logo strip hides itself while this list is empty.
 */
export const clientLogos: string[] = []

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Our Work', to: '/work' },
  { label: 'Blog', to: '/blog' },
  { label: 'Breach to Patch', to: '/breach-to-patch' },
  { label: 'Book a Call', to: mailto('Booking a free 20-minute call') },
]

export const whyPoints = [
  'One team for design and engineering — from the first sketch to code running in production, so you never have to re-explain your vision to someone new.',
  'We fit into the way you already work. No rebuilding your team, no tearing up your design system.',
  'We’ve worked with two-person startups and global enterprises, so we know which rules to keep and which to bend.',
]

export type ServiceIcon = 'uiux' | 'branding' | 'product' | 'engineering' | 'mobile' | 'web'
export const services: { icon: ServiceIcon; title: string; body: string; note: string }[] = [
  {
    icon: 'uiux',
    title: 'UI/UX Design',
    body: 'Interfaces people understand on the first try — so they sign up, stick around, and tell their friends about you.',
    note: 'For startups finding their feet, SaaS teams scaling up, and big platforms that need a fresh pair of eyes.',
  },
  {
    icon: 'branding',
    title: 'Branding',
    body: 'A brand that looks and sounds like you on your best day — from the first impression to the smallest detail.',
    note: 'Built to earn trust long before anyone books a demo.',
  },
  {
    icon: 'product',
    title: 'Product Design',
    body: 'From the first sketch to the version your users can’t imagine working without — research, strategy, prototypes and polished UI.',
    note: 'We treat your product like it’s ours. For a while, it kind of is.',
  },
  {
    icon: 'engineering',
    title: 'Software Engineering',
    body: 'Full products, built end to end — frontend, backend, APIs, databases, payments and cloud infrastructure — from MVP to scale.',
    note: 'We ship our own products too, so we build yours like we’d have to run it.',
  },
  {
    icon: 'mobile',
    title: 'Mobile Apps',
    body: 'iOS and Android apps, designed and built — natural in the hand, reliable under the hood, and shipped to the App Store and Google Play.',
    note: 'Built for the hundredth open, not just the first.',
  },
  {
    icon: 'web',
    title: 'Web Development',
    body: 'Fast, accessible websites and web apps — so what goes live is exactly what you signed off.',
    note: 'Modern frameworks, clean code, and a proper handover so your team can own it.',
  },
]

export type FeatureGroup = { title: string; items: string[] }

export type Plan = {
  tag: string
  name: string
  price: string
  period: string
  /** Optional local-currency price shown beside the dollar price, e.g. "₦150,000". */
  local?: string
  offer: string
  primary: string
  secondary: string
  description: string
  /** Short list shown on the home page */
  summary: FeatureGroup
  /** Full grouped list shown on the pricing page */
  groups: FeatureGroup[]
  highlighted?: boolean
}

export const retainerPlans: Plan[] = [
  {
    tag: 'Starter',
    name: 'Startup MVP',
    price: '2,999',
    period: '/ Month',
    offer: 'For the First 25 Clients – Then $3,500',
    primary: 'Start with this plan',
    secondary: 'Claim the launch price',
    description: 'Everything you need to get your idea out of your head and in front of real people.',
    summary: {
      title: 'Includes',
      items: ['Logo Design', 'Brand Guidelines', 'Landing Page', 'Marketing Pages', 'Pitch Deck', 'Website Design', '1 Dedicated Designer', '1 Task at a Time'],
    },
    groups: [
      { title: 'Includes', items: ['Logo Design', 'Brand Guidelines', 'Landing Page', 'Marketing Pages', 'Pitch Deck', 'Social Media Creatives'] },
      { title: 'Collaboration', items: ['Dedicated Designer', 'Slack Communication', 'Unlimited Revisions & Concepts', '1 Task at a Time', '48-72 hours turnaround time'] },
      { title: 'Perfect For', items: ['Early-stage startups', 'SaaS founders', 'AI startups', 'MVP validation'] },
    ],
  },
  {
    tag: 'Pro Plan',
    name: 'Product Partner',
    price: '4,450',
    period: '/ Month',
    offer: 'For the First 10 Clients – Then $5,850',
    primary: 'Talk it through with us',
    secondary: 'Claim the launch price',
    description: 'For teams with traction who want a design partner in the room, not just an extra pair of hands.',
    summary: {
      title: 'Product Design',
      items: ['Product Design', 'SaaS Dashboard', 'Mobile App Design', 'Design System', 'Component Library', '2 Dedicated Designers', '2 Task at a Time'],
    },
    groups: [
      { title: 'Strategy', items: ['Discovery Workshop', 'UX Research', 'Product Strategy', 'Roadmap Planning'] },
      { title: 'Product Design', items: ['Marketing Website', 'SaaS Dashboard', 'Mobile App Design', 'Design System', 'Component Library'] },
      { title: 'Collaboration', items: ['Weekly Sprint Calls', 'Slack Channel', 'Unlimited Revisions & Concepts', '2 Task at a Time', '24-48 hours turnaround time'] },
      { title: 'Perfect For', items: ['SaaS Companies', 'AI, eCommerce, Healthcare Products', 'Growing Startups', 'Product Teams'] },
    ],
    highlighted: true,
  },
  {
    tag: 'Team Plan',
    name: 'Build & Launch',
    price: 'XX,450',
    period: '/ Month',
    offer: 'For the First 5 Clients – Flat 15% OFF',
    primary: 'Talk it through with us',
    secondary: 'Tell us what you need',
    description: 'A small team that designs and builds right alongside you, for as long as you need us.',
    summary: {
      title: 'Product Design',
      items: ['Marketing Website', 'SaaS Dashboard', 'Mobile App Design', 'Design System', 'Component Library & Tokens', 'Small Dedicate Team', 'Custom Dedicated Work'],
    },
    groups: [
      { title: 'Branding', items: ['Logo Suite', 'Complete Brand Identity'] },
      { title: 'Product Design', items: ['Marketing Website', 'SaaS Dashboard', 'Mobile App Design', 'Design System', 'Component Library & Tokens', 'eCommerce Solutions'] },
      { title: 'Development', items: ['React / Next.js', 'Webflow / Framer / Elementor', 'Backend Integration', 'CMS Development', 'Performance Optimization'] },
      { title: 'Collaboration', items: ['Weekly Sprint Calls', 'Trello / Slack Channel', 'Daily Progress Updates', 'Dedicated Small Team', 'Pause and cancel anytime'] },
      { title: 'Perfect For', items: ['Funded Startups', 'Enterprise Products', 'Complex Platforms'] },
    ],
  },
]

export const fixedPlans: Plan[] = [
  {
    tag: 'Starter',
    name: 'Startup Launch',
    price: '2,499',
    period: '/ single project',
    offer: 'For the First 50 Clients – Then $3,150',
    primary: 'Start with this plan',
    secondary: 'Claim the launch price',
    description: 'A brand, a landing page and a launch-ready site — for founders who are ready to go live.',
    summary: {
      title: 'Complete Package',
      items: ['2-4 Logo Options', 'Single Landing Page', 'Landing Page Development', 'Webflow / React / HTML', 'Startup friendly', '1 Revision', '3-4 Weeks Delivery'],
    },
    groups: [
      { title: 'Brand Design', items: ['2-4 Logo Options', '2 Revisions on Selected Logo', 'Colour Primary & Secondary', 'Font & Typography'] },
      { title: 'Web Design', items: ['1 Page Only', 'Single Landing Page', 'Mobile Responsive', '1 Concept, 1 Revision', 'Up to 6 Sections'] },
      { title: 'Development', items: ['Landing Page Development', 'No-Code Development', 'Webflow / React / HTML', 'Source Code'] },
      { title: 'Industry / Domain', items: ['Artificial Intelligence (AI) Website', 'Healthcare Website', 'Mortgage & Fintech Website', 'SaaS Website', 'eCommerce & Retail Stores'] },
    ],
  },
  {
    tag: 'Pro Plan',
    name: 'MVP Launch',
    price: '4,950',
    period: '/ MVP design sprint',
    offer: 'For the First 30 Clients – Then $6,250',
    primary: 'Talk it through with us',
    secondary: 'Claim the launch price',
    description: 'A focused sprint that turns your idea into a product people can actually click through.',
    summary: {
      title: 'Complete Package',
      items: ['Product Strategy', 'UX Design & Wireframe', 'up to 10 Screens', 'Developer-Ready Figma Files', 'Web App / Mobile App', '2 Revisions', '5 Weeks Delivery'],
    },
    groups: [
      { title: 'Strategy & UX', items: ['Product Strategy', 'UX Discovery Session', 'User Flow Mapping'] },
      { title: 'Choose any 1 Task', items: ['5 Page Website Design', '10 Screen Mobile App Design', '7 Dashboard Screens'] },
      { title: 'Handoff', items: ['Developer-Ready Figma Files', '2 Revisions Included', 'Design Components'] },
      { title: 'Timeline', items: ['First Draft in 5–7 Business Days', 'Revisions 2-3 Days', 'Final Delivery in 5 Weeks'] },
      { title: 'Industry / Domain', items: ['Artificial Intelligence (AI) Products', 'Healthcare Products', 'Mortgage & Fintech Products', 'SaaS Products', 'eCommerce & Retail Stores'] },
    ],
    highlighted: true,
  },
  {
    tag: 'Team Plan',
    name: 'Custom Plan',
    price: 'XX,450',
    period: '/ enterprise level',
    offer: 'For the First 5 Clients – Flat 15% OFF',
    primary: 'Talk it through with us',
    secondary: 'Tell us what you need',
    description: 'Big, unusual or hard to pin down? Let’s shape a plan around it together.',
    summary: {
      title: 'Custom Package',
      items: ['Branding', 'Website Design', 'SaaS Product Design', 'Mobile Apps', 'Design System', 'Frontend Development', 'eCommerce'],
    },
    groups: [
      { title: 'Branding', items: ['Logo Design', 'Brand Identity', 'Brand Guidelines', 'Visual Assets'] },
      { title: 'Website', items: ['Landing Pages', 'Marketing Website', 'UX Strategy', 'Design & Development'] },
      { title: 'Product Design', items: ['SaaS Dashboard', 'Mobile App Design', 'Web Application Design', 'Design System', 'Developer Handoff'] },
      { title: 'Development', items: ['Webflow / Framer', 'React / Next.js', 'CMS Integration', 'Performance Optimization', 'eCommerce'] },
    ],
  },
]

/**
 * Brand & Content plans, priced for Nigerian founders and small businesses.
 * Naira is the real price; dollars are approximate at ₦1,500 ≈ $1 — update both if the rate moves.
 */
export const brandPlans: Plan[] = [
  {
    tag: 'Brand Kit',
    name: 'Brand Starter',
    price: '100',
    period: '/ one-time',
    local: '₦150,000',
    offer: 'Paid once — every file is yours to keep',
    primary: 'Start with this plan',
    secondary: 'Get my brand kit',
    description: 'A clean, simple identity so your business looks the part from day one.',
    summary: {
      title: 'Includes',
      items: ['Logo — 2 concepts', 'Colour palette & fonts', 'Mini brand guide (PDF)', 'Social media profile kit', '2 revisions', '7–10 days delivery'],
    },
    groups: [
      { title: 'Brand Identity', items: ['Logo — 2 concepts', 'Colour palette', 'Font pairing'] },
      { title: 'You get', items: ['Mini brand guide (PDF)', 'Profile & cover images for socials', 'All files — PNG, SVG & PDF'] },
      { title: 'Timeline', items: ['2 revisions', '7–10 days delivery'] },
      { title: 'Perfect For', items: ['New businesses', 'Side hustles going pro', 'Rebrands on a budget'] },
    ],
  },
  {
    tag: 'Most Popular',
    name: 'Content Monthly',
    price: '67',
    period: '/ Month',
    local: '₦100,000',
    offer: '+1 free advert post every month',
    primary: 'Talk it through with us',
    secondary: 'Start my monthly posts',
    description: 'Fresh, on-brand posts every month, so your page never goes quiet.',
    summary: {
      title: 'Every month',
      items: ['8 flyers or campaign posts', '1 free advert post', 'Sized for Instagram, X, LinkedIn & WhatsApp', '2 revisions per design', '48-hour turnaround'],
    },
    groups: [
      { title: 'Every month', items: ['8 flyers or campaign posts', '1 free advert post', 'Sized for every platform'] },
      { title: 'How it works', items: ['Send your briefs on WhatsApp or email', '2 revisions per design', '48-hour turnaround'] },
      { title: 'Perfect For', items: ['Shops & small brands', 'Events & promos', 'Businesses that post weekly'] },
    ],
    highlighted: true,
  },
  {
    tag: 'Best Value',
    name: 'Brand + Launch',
    price: '150',
    period: '/ first month',
    local: '₦225,000',
    offer: 'Save ₦25,000 – Then ₦100,000/month',
    primary: 'Talk it through with us',
    secondary: 'Launch my brand',
    description: 'Your brand kit plus your first month of posts — everything you need to show up properly.',
    summary: {
      title: 'Bundle',
      items: ['Everything in Brand Starter', 'First month of Content Monthly', '8 launch posts + 1 free advert', 'Matching launch templates', 'Then ₦100,000/month — cancel anytime'],
    },
    groups: [
      { title: 'Brand', items: ['Everything in Brand Starter'] },
      { title: 'Launch content', items: ['8 launch posts or flyers', '1 free advert post', 'Matching post templates'] },
      { title: 'After month one', items: ['Continues as Content Monthly', '₦100,000/month', 'Cancel anytime'] },
    ],
  },
]

/** Comparison table. `true` = included, `false` = not included, string = detail. */
export type CompareCell = boolean | string
export type CompareGroup = { title: string; rows: { label: string; cells: [CompareCell, CompareCell, CompareCell] }[] }
export type CompareTableData = { ctas: [string, string, string]; groups: CompareGroup[] }

export const retainerCompare: CompareTableData = {
  ctas: ['Start here', 'Start here', 'Let’s talk'],
  groups: [
    {
      title: 'Features',
      rows: [
        { label: 'Brand Design', cells: [true, true, true] },
        { label: 'Website & Landing Pages', cells: [true, true, true] },
        { label: 'Design System', cells: [true, 'Yes, Advance', 'Yes, Enterprise Level'] },
        { label: 'Unlimited Requests', cells: [true, true, true] },
        { label: 'Unlimited Revisions', cells: [true, true, true] },
        {
          label: 'Weekly Strategy Calls',
          cells: [false, 'Weekly Strategy & Ideation Call — coordinated by our UX Consultant.', 'Weekly Strategy & Product Planning Session — led by our UX Consultant.'],
        },
      ],
    },
    {
      title: 'Collaboration',
      rows: [
        { label: 'Premium Quality Design', cells: [true, true, true] },
        { label: 'Best For', cells: ['Early-stage Startups', 'Growing SaaS & AI', 'Funded Startups & Enterprise'] },
        { label: 'Creative Director Support', cells: [false, '+ Part-time Support', '+ Full-time Support'] },
        { label: 'Dedicated Designer', cells: ['1 Senior Designer', 'Senior Design Team', 'Dedicated Product Team'] },
        { label: 'Active Tasks', cells: ['1 at a time', '2 at a time', 'Multiple concurrent workstreams'] },
        { label: 'Turnaround', cells: ['2–4 Business Days', '1–3 Business Days', 'Sprint Based'] },
        { label: 'Frontend Development', cells: [false, 'Optional', 'Included'] },
      ],
    },
  ],
}

export const fixedCompare: CompareTableData = {
  ctas: ['Start here', 'Start here', 'Let’s talk'],
  groups: [
    {
      title: 'Features',
      rows: [
        { label: 'Logo Design', cells: [true, false, 'Yes, Advance'] },
        { label: 'Website & Landing Pages', cells: ['1 Page', 'Up to 5 Pages', true] },
        { label: 'Design System', cells: [false, 'Yes, Advance', 'Yes, Enterprise Level'] },
        { label: 'Revisions', cells: ['1', '2', '2-3'] },
        { label: 'No-Code Development', cells: [true, false, 'Optional (Design/Code)'] },
        {
          label: 'Weekly Strategy Calls',
          cells: [false, 'Weekly Strategy & Ideation Call — coordinated by our UX Consultant.', 'Weekly Strategy & Product Planning Session — led by our UX Consultant.'],
        },
      ],
    },
    {
      title: 'Collaboration',
      rows: [
        { label: 'Premium Quality Design', cells: [true, true, true] },
        { label: 'Best For', cells: ['Early-stage Startups', 'Growing SaaS & AI', 'Funded Startups & Enterprise'] },
        {
          label: 'Scalable',
          cells: [false, 'Use your 15 screens however you need — website, SaaS product, dashboard, or mobile app.', 'No screen limits — your plan is fully customized based on project scope.'],
        },
        { label: 'Dedicated Designer', cells: ['1 Senior Designer', 'Senior Design Team', 'Dedicated Product Team'] },
        { label: 'Turnaround', cells: ['3–4 Weeks', '5–6 Weeks', 'Sprint Based — Custom Timeline'] },
        { label: 'Frontend Development', cells: [false, 'Optional', 'Included'] },
      ],
    },
  ],
}

// TODO: replace with the MacedonLabs Dribbble profile URL
export const DRIBBBLE_URL = 'https://dribbble.com'

export type ProjectVisualKind = 'dashboard' | 'mobile' | 'website' | 'brand' | 'commerce'
export type Project = {
  slug: string
  name: string
  title: string
  description: string
  tags: string[]
  year: string
  /** Accent colour used for the project's visual */
  accent: string
  /** Soft background tint for the visual */
  tint: string
  visual: ProjectVisualKind
}

// Placeholder projects — replace names, copy and visuals with your real case studies.
export const projects: Project[] = [
  {
    slug: 'lumen-ai',
    name: 'Lumen AI',
    title: 'Helping a data team finally see what their numbers were saying',
    description:
      'The founders had brilliant data and a product their own customers found confusing. We spent the first two weeks just listening to users, then rebuilt the structure, a design system and a dashboard people now open first thing in the morning.',
    tags: ['Product Design', 'Design System', 'SaaS'],
    year: '2026',
    accent: '#9638f5',
    tint: '#f3ebfe',
    visual: 'dashboard',
  },
  {
    slug: 'pulse-health',
    name: 'Pulse Health',
    title: 'Making a doctor’s visit feel as easy as sending a text',
    description: 'A small health team wanted patients to stop dreading appointments. We designed an iOS and Android app around one idea: you should be able to book a visit in three taps.',
    tags: ['Mobile App', 'UX Research'],
    year: '2026',
    accent: '#0f9f6e',
    tint: '#e6f6ef',
    visual: 'mobile',
  },
  {
    slug: 'northwind',
    name: 'Northwind Finance',
    title: 'A mortgage site that talks like a person, not a bank',
    description: 'Mortgages are stressful enough. We wrote, designed and built a Webflow site with a plain-English rate calculator, and handed over a CMS the team can update without waiting on a developer.',
    tags: ['Web Design', 'Webflow'],
    year: '2025',
    accent: '#2563eb',
    tint: '#e8effd',
    visual: 'website',
  },
  {
    slug: 'oak-ember',
    name: 'Oak & Ember',
    title: 'Giving a family coffee roaster a brand as warm as their café',
    description: 'They were moving from one café onto supermarket shelves and didn’t want to lose what made them special. Logo, packaging and guidelines that keep the warmth intact.',
    tags: ['Branding', 'Packaging'],
    year: '2025',
    accent: '#ea580c',
    tint: '#fdf0e7',
    visual: 'brand',
  },
  {
    slug: 'vela',
    name: 'Vela Commerce',
    title: 'An online store that finally feels like the brand behind it',
    description: 'Their products were beautiful; their template store wasn’t. We designed and built a custom Shopify storefront with story-led product pages and a checkout that’s easy on a phone.',
    tags: ['eCommerce', 'React / Next.js'],
    year: '2025',
    accent: '#e11d48',
    tint: '#fdecef',
    visual: 'commerce',
  },
]

export type Testimonial = { quote: string; name: string; role: string; avatar: string }

/**
 * Add your own client reviews here (put avatars in public/images and use asset('file.webp')).
 * The reviews section hides itself while this list is empty.
 */
export const testimonials: Testimonial[] = []

export const faqs = [
  {
    q: 'What does “No limits on revisions” mean?',
    a: 'It means we keep going until it feels right. Add as many requests to your queue as you like, put them in the order that matters to you, and we’ll work through them one at a time. When you’re happy with something, we move on to the next. No counting rounds, and no awkward “that’ll cost extra” emails.',
  },
  {
    q: 'How fast will I see progress?',
    a: 'Most design requests land in 2–4 business days, depending on how big they are. Builds run in weekly sprints, with a live preview link so you can try each feature as it lands. Larger pieces take longer — but you’ll always know where things stand, because we’ll tell you before you have to ask.',
  },
  {
    q: 'Who will I be working with?',
    a: 'Our own in-house designers and software engineers — no outsourcing, no freelancer roulette. We match you with people who’ve worked on projects like yours, and a lead reviews every design and every release before it reaches you.',
  },
  {
    q: 'How does onboarding work?',
    a: 'Pick a plan and you’ll get a Slack invite within 15 minutes. Say hi, tell us what’s on your mind, and we’ll take it from there. Most people share their first request on day one.',
  },
  {
    q: 'Are there any refunds?',
    a: 'Because we start putting real hours into your project from day one, payments are non-refundable. What we promise instead is this: if something isn’t working, tell us. We’d much rather fix it with you than lose you, and we’ll keep at it until the partnership is genuinely worth it.',
  },
  {
    q: 'What is the difference between Fixed & Retainer?',
    a: 'A fixed project is best when you already know what you need — the scope, the deadline, the deliverables. A retainer is for ongoing work: one month, three, six, or a long-term partner who knows your product inside out and helps it grow.',
  },
  {
    q: 'Is there a trial available for Retainer?',
    a: 'Yes. You can spend a week with us for $1,850 USD. It’s the easiest way to see how we work, how we communicate, and whether we’re the right people for your idea — before you commit to anything longer.',
  },
]

export const brandCompare: CompareTableData = {
  ctas: ['Start here', 'Start here', 'Let’s talk'],
  groups: [
    {
      title: 'What you get',
      rows: [
        { label: 'Logo & brand kit', cells: [true, false, true] },
        { label: 'Mini brand guide (PDF)', cells: [true, false, true] },
        { label: 'Flyers / campaign posts', cells: [false, '8 every month', '8 in month one'] },
        { label: 'Free advert post', cells: [false, '1 every month', '1 in month one'] },
        { label: 'Social media profile kit', cells: [true, false, true] },
      ],
    },
    {
      title: 'Working together',
      rows: [
        { label: 'Price', cells: ['₦150,000 once (≈ $100)', '₦100,000 / month (≈ $67)', '₦225,000 first month (≈ $150)'] },
        { label: 'Revisions', cells: ['2 rounds', '2 per design', '2 per design'] },
        { label: 'Turnaround', cells: ['7–10 days', '48 hours per post', 'Brand in 7–10 days, then 48h per post'] },
        { label: 'Best For', cells: ['New businesses', 'Brands that post weekly', 'Launching from scratch'] },
      ],
    },
  ],
}
