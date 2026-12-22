import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { products } from '@/data/products'
import { absolute, JsonLd } from '@/lib/jsonld'
import { SITE_NAME } from '@/lib/site'
import ProductPage from '@/views/ProductPage'
import { siteImages } from '@/data/images'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = products.find((x) => x.slug === slug)
  if (!p) return { title: 'Project not found' }
  const url = `/products/${p.slug}`
  const image = p.gallery?.[0]?.src ?? siteImages.shareImage.src
  return {
    title: `${p.name} — ${p.tagline}`,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { title: `${p.name} by ${SITE_NAME}`, description: p.summary, url, images: [image] },
    twitter: { card: 'summary_large_image', title: `${p.name} by ${SITE_NAME}`, description: p.summary, images: [image] },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const p = products.find((x) => x.slug === slug)
  if (!p) notFound()
  return (
    <>
      {p.status !== 'building' && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: p.name,
            description: p.summary,
            applicationCategory: 'WebApplication',
            operatingSystem: 'Web',
            ...(p.url ? { url: p.url } : {}),
            ...(p.gallery?.[0] ? { screenshot: absolute(p.gallery[0].src) } : {}),
            creator: { '@type': 'Organization', name: SITE_NAME },
          }}
        />
      )}
      <ProductPage slug={slug} />
    </>
  )
}
