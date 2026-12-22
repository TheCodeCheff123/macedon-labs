import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { securityArticles } from '@/data/security'
import { articleJsonLd, JsonLd } from '@/lib/jsonld'
import ArticlePage from '@/views/ArticlePage'
import { siteImages } from '@/data/images'

type Props = { params: Promise<{ slug: string }> }

/** Every article is prerendered at build time. */
export function generateStaticParams() {
  return securityArticles.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = securityArticles.find((x) => x.slug === slug)
  if (!a) return { title: 'Article not found' }
  const url = `/breach-to-patch/${a.slug}`
  const image = a.image ?? siteImages.shareImage.src
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: a.title, description: a.excerpt, url, publishedTime: a.date, images: [image] },
    twitter: { card: 'summary_large_image', title: a.title, description: a.excerpt, images: [image] },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const a = securityArticles.find((x) => x.slug === slug)
  if (!a) notFound()
  return (
    <>
      <JsonLd data={articleJsonLd(a, `/breach-to-patch/${a.slug}`)} />
      <ArticlePage collection="security" slug={slug} />
    </>
  )
}
