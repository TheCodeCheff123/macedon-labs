import type { Article } from '@/data/articles'
import { SITE_NAME, SITE_URL } from './site'
import { siteImages } from '@/data/images'

/** Renders structured data as an inline JSON-LD script ("<" escaped so it can't break out). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`)

export function articleJsonLd(a: Article, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    dateModified: a.date,
    image: absolute(a.image ?? siteImages.shareImage.src),
    mainEntityOfPage: absolute(path),
    author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: absolute('/brand/logo-color.png') } },
  }
}
