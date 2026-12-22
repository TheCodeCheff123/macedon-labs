import content from '../../content/security.json'
import { published, type Article } from './articles'
import { seriesArticles } from './series'

/** Standalone guides (not part of a series), newest first. They live in content/security.json, edited in the studio. */
export const guideArticles: Article[] = published((content as unknown as Article[]).filter((a) => !a.series))

/** Everything in Breach to Patch: the series first, then standalone guides. */
export const securityArticles: Article[] = [...seriesArticles, ...guideArticles]
