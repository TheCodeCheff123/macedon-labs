import type { Metadata } from 'next'
import Home from '@/views/Home'

export const metadata: Metadata = {
  description: 'A small design team that gets properly invested in what you’re building. Product, brand and web design for founders — shaped, designed and launched with you.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', description: 'A small design team that gets properly invested in what you’re building. Product, brand and web design for founders — shaped, designed and launched with you.' },
}

export default function Page() {
  return <Home />
}
