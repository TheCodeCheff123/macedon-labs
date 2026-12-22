import type { Metadata } from 'next'
import PrivacyPage from '@/views/PrivacyPage'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How MacedonLabs collects, uses and protects your personal information — and how to exercise your data rights.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: '/privacy', title: 'Privacy Policy', description: 'How MacedonLabs collects, uses and protects your personal information — and how to exercise your data rights.' },
}

export default function Page() {
  return <PrivacyPage />
}
