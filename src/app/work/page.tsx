import type { Metadata } from 'next'
import WorkPage from '@/views/WorkPage'

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Selected product, brand and web projects by MacedonLabs — ideas we’ve helped bring to life.',
  alternates: { canonical: '/work' },
  openGraph: { url: '/work', title: 'Our Work', description: 'Selected product, brand and web projects by MacedonLabs — ideas we’ve helped bring to life.' },
}

export default function Page() {
  return <WorkPage />
}
