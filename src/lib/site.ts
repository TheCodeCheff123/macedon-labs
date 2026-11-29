/**
 * Public URL of the site — used for canonical links, Open Graph, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://macedonlabs.com).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://macedonlabs.com').replace(/\/$/, '')

export const SITE_NAME = 'MacedonLabs'
export const SITE_TAGLINE = 'Product design & engineering partner for founders'
export const SITE_DESCRIPTION =
  'MacedonLabs is a product design and software engineering team for founders. We design, build and ship web apps, mobile apps, SaaS products and brands — with practical security guidance in Breach to Patch.'
