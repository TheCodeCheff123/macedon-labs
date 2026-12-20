import type { MetadataRoute } from 'next'
import { blogArticles } from '@/data/blog'
import { caseStudies } from '@/data/caseStudies'
import { products } from '@/data/products'
import { securityArticles } from '@/data/security'
import { SITE_URL } from '@/lib/site'

// Required for the static export (output: 'export').
export const dynamic = 'force-static'

// Fixed dates (not "now"), so the sitemap is fully static.
const SITE_UPDATED = '2026-11-27'

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified = SITE_UPDATED): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    priority,
  })
  return [
    page('/', 1),
    page('/pricing', 0.9),
    page('/work', 0.8, '2026-12-19'),
    page('/blog', 0.8),
    page('/breach-to-patch', 0.8),
    page('/referral', 0.6),
    page('/privacy', 0.3),
    ...caseStudies.map((s) => page(`/work/${s.slug}`, 0.8, '2026-12-19')),
    ...products.map((p) => page(`/products/${p.slug}`, p.status === 'building' ? 0.4 : 0.7)),
    ...blogArticles.map((a) => page(`/blog/${a.slug}`, 0.7, a.date)),
    ...securityArticles.map((a) => page(`/breach-to-patch/${a.slug}`, 0.7, a.date)),
  ]
}
