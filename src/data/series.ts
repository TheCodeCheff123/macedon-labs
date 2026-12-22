import content from '../../content/security.json'
import type { Article } from './articles'
import { siteImages } from './images'

export const shippingSeries = {
  id: 'shipping-without-a-shield',
  title: 'Shipping Without a Shield',
  subtitle: 'What happens when fast-moving teams treat security as an afterthought.',
  description:
    'A four-part series on why modern teams can’t afford to bolt security on later — real failure modes, what they look like under the hood, and how to protect what you’re building without slowing down.',
  image: siteImages.seriesArtwork.src,
  thumb: siteImages.seriesThumb.src,
}

/** The intro and its parts, in reading order. They live in content/security.json, edited in the studio. */
export const seriesArticles: Article[] = (content as unknown as Article[])
  .filter((a) => a.series?.id === shippingSeries.id && !a.draft)
  .map((a) => ({ ...a, image: shippingSeries.image }))
  .sort((a, b) => a.series!.part - b.series!.part)
