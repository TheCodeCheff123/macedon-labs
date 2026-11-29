import type { Metadata } from 'next'
import PricingPage from '@/views/PricingPage'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Honest pricing for design and development: monthly retainers from $2,999 and fixed projects from $2,499. Compare plans and pick what fits today.',
  alternates: { canonical: '/pricing' },
  openGraph: { url: '/pricing', title: 'Pricing', description: 'Honest pricing for design and development: monthly retainers from $2,999 and fixed projects from $2,499. Compare plans and pick what fits today.' },
}

export default function Page() {
  return <PricingPage />
}
