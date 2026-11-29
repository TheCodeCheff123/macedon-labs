/**
 * Public URL of the site — used for canonical links, Open Graph, the sitemap and robots.txt.
 * Defaults to the Cloudflare Pages address. When a custom domain is connected, set
 * NEXT_PUBLIC_SITE_URL in Cloudflare (e.g. https://macedonlabs.com) and redeploy.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://macedonlabs.pages.dev').replace(/\/$/, '')

export const SITE_NAME = 'MacedonLabs'
export const SITE_TAGLINE = 'Product design & engineering partner for founders'
export const SITE_DESCRIPTION =
  'MacedonLabs is a product design and software engineering team for founders. We design, build and ship web apps, mobile apps, SaaS products and brands — with practical security guidance in Breach to Patch.'
