import type { Metadata } from 'next'
import WorkPage from '@/views/WorkPage'

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Selected products, apps, brands and websites designed and built by MacedonLabs — ideas we’ve helped bring to life.',
  alternates: { canonical: '/work' },
  openGraph: { url: '/work', title: 'Our Work', description: 'Selected products, apps, brands and websites designed and built by MacedonLabs — ideas we’ve helped bring to life.' },
}

export default function Page() {
  return <WorkPage />
}
