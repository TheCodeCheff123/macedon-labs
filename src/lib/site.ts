/**
 * Public URL of the site — used for canonical links, Open Graph, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://macedonlabs.com).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://macedonlabs.com').replace(/\/$/, '')

export const SITE_NAME = 'MacedonLabs'
export const SITE_TAGLINE = 'Design partner for founders'
export const SITE_DESCRIPTION =
  'MacedonLabs is a small design and product team for founders — UI/UX, branding, product design, mobile apps and web development, with practical security guidance in Breach to Patch.'
