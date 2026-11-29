/**
 * Referral partner programme: the single source of truth for rates and terms.
 * Change numbers here and the page, calculator and fine print all update.
 */
export const referral = {
  /** Standard commission on a new web design client's first project. */
  standardRate: 0.1,
  /** Pre-sold, ready-to-sign deals at our full rate card. */
  presoldRate: 0.12,
  /** Cap when a project needs heavy discounting below our standard package floor. */
  discountedRate: 0.05,
  /** Optional commission on an initial maintenance retainer. */
  retainerRate: 0.05,
  retainerMonths: { min: 3, max: 6 },
  /** How long an introduction stays valid. */
  windowDays: 90,
  /** Example milestone split used to show how payouts follow client payments. */
  milestones: [
    { label: 'Deposit', share: 0.5 },
    { label: 'Final balance', share: 0.5 },
  ],
}

export type DealType = 'standard' | 'presold' | 'discounted'

export const dealTypes: { id: DealType; label: string; rate: number; note: string }[] = [
  { id: 'standard', label: 'Standard intro', rate: referral.standardRate, note: 'You introduce, we take it from there.' },
  { id: 'presold', label: 'Pre-sold, ready to sign', rate: referral.presoldRate, note: 'They’re sold and signing at our full rate card.' },
  { id: 'discounted', label: 'Heavily discounted', rate: referral.discountedRate, note: 'Priced below our package floor — capped at 5% or a flat finder’s fee.' },
]

export const referralTerms: { title: string; body: string }[] = [
  {
    title: 'What you earn',
    body: 'A standard 10% commission on every new web design client you introduce. It rises to 12% for pre-sold, ready-to-sign deals at our full rate card, plus an optional 5% on the first 3 to 6 months of any initial maintenance retainer.',
  },
  {
    title: 'How commission is calculated',
    body: 'Commission is calculated on net service revenue — after third-party pass-through costs such as domains, hosting, paid licences and taxes are deducted.',
  },
  {
    title: 'When you get paid',
    body: 'Payouts are pro-rata as client payments clear, matching our deposit and final balance milestones. We never pay commission upfront before the client’s funds arrive.',
  },
  {
    title: 'What counts as a referral',
    body: 'Referral credit applies to the client’s first project when you make a direct introduction to a lead who isn’t already in active discussions with our studio.',
  },
  {
    title: 'How long an introduction lasts',
    body: 'Your introduction stays valid for 90 days from the date you make it. If they sign within that window, the credit is yours.',
  },
  {
    title: 'Discounted projects',
    body: 'If a project needs heavy discounting below our standard package floor, the commission adjusts to a 5% cap or a flat finder’s fee — agreed with you before the project starts.',
  },
]

export const referralFaqs = [
  {
    q: 'Do I need to sign anything to become a partner?',
    a: 'No paperwork to get started. Make an introduction and we’ll confirm the terms with you in writing once the client is ready to sign.',
  },
  {
    q: 'What if the person I introduce already knows you?',
    a: 'If they’re already in active discussions with us, the referral credit doesn’t apply. If we spoke months ago and nothing is moving, tell us — we’ll check and let you know honestly.',
  },
  {
    q: 'Do I earn on future projects with the same client?',
    a: 'The commission covers the client’s first project, plus the optional 5% on the first 3 to 6 months of an initial maintenance retainer.',
  },
  {
    q: 'How will I know the status of my referral?',
    a: 'We’ll email you when we first speak with them, when they sign, and each time a payment clears and your commission is on its way.',
  },
]
