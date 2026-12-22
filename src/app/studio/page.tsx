import type { Metadata } from 'next'
import Studio from '@/studio/Studio'

export const metadata: Metadata = {
  title: 'Studio',
  description: '',
  alternates: { canonical: null },
  robots: { index: false, follow: false },
}

export default function Page() {
  return <Studio />
}
