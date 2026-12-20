import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { caseStudies } from '@/data/caseStudies'
import { absolute, JsonLd } from '@/lib/jsonld'
import { SITE_NAME, SITE_URL } from '@/lib/site'
import CaseStudyPage from '@/views/CaseStudyPage'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = caseStudies.find((x) => x.slug === slug)
  if (!s) return { title: 'Case study not found' }
  const url = `/work/${s.slug}`
  const title = `${s.name} case study`
  return {
    title,
    description: s.summary,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: s.title, description: s.summary, url, images: [s.cover.src] },
    twitter: { card: 'summary_large_image', title: s.title, description: s.summary, images: [s.cover.src] },
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const s = caseStudies.find((x) => x.slug === slug)
  if (!s) notFound()
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: s.name,
          headline: s.title,
          description: s.summary,
          image: absolute(s.cover.src),
          url: absolute(`/work/${s.slug}`),
          sameAs: s.url,
          keywords: s.tags.join(', '),
          creator: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
        }}
      />
      <CaseStudyPage study={s} />
    </>
  )
}
