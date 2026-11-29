import type { Metadata } from 'next'
import ReferralPage from '@/views/ReferralPage'

const description =
  'Become a MacedonLabs referral partner: earn 10% on every new web design client you introduce, 12% on pre-sold deals, plus 5% on their first months of maintenance.'

export const metadata: Metadata = {
  title: 'Referral Partner Programme',
  description,
  alternates: { canonical: '/referral' },
  openGraph: { url: '/referral', title: 'Referral Partner Programme', description },
}

export default function Page() {
  return <ReferralPage />
}
