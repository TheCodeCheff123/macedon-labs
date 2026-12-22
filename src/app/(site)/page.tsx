import type { Metadata } from 'next'
import Home from '@/views/Home'

export const metadata: Metadata = {
  description: 'A small product team of designers and software engineers. We design, build and ship web apps, mobile apps and SaaS products for founders — from the first idea to live users.',
  alternates: { canonical: '/' },
  openGraph: { url: '/', description: 'A small product team of designers and software engineers. We design, build and ship web apps, mobile apps and SaaS products for founders — from the first idea to live users.' },
}

export default function Page() {
  return <Home />
}
