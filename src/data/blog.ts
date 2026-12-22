import content from '../../content/blog.json'
import { published, type Article } from './articles'

/** Blog posts, newest first. The posts themselves live in content/blog.json, edited in the studio. */
export const blogArticles: Article[] = published(content as unknown as Article[])
