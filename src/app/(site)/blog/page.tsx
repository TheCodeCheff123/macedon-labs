import type { Metadata } from 'next'
import BlogPage from '@/views/BlogPage'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Practical, no-fluff advice on product, design and growth for founders — from free AI tools to pricing your first product.',
  alternates: { canonical: '/blog' },
  openGraph: { url: '/blog', title: 'Blog', description: 'Practical, no-fluff advice on product, design and growth for founders — from free AI tools to pricing your first product.' },
}

export default function Page() {
  return <BlogPage />
}
