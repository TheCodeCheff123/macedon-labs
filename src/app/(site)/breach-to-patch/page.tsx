import type { Metadata } from 'next'
import SecurityPage from '@/views/SecurityPage'

export const metadata: Metadata = {
  title: 'Breach to Patch — Cybersecurity for founders',
  description: 'Plain-English cybersecurity for founders and small teams: how breaches actually happen and the simple fixes that close the gaps. Includes the Shipping Without a Shield series.',
  alternates: { canonical: '/breach-to-patch' },
  openGraph: { url: '/breach-to-patch', title: 'Breach to Patch — Cybersecurity for founders', description: 'Plain-English cybersecurity for founders and small teams: how breaches actually happen and the simple fixes that close the gaps. Includes the Shipping Without a Shield series.' },
}

export default function Page() {
  return <SecurityPage />
}
