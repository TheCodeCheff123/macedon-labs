# MacedonLabs website (Next.js)

Marketing site for MacedonLabs — home, pricing, our work, blog, Breach to Patch security guides, product case studies and privacy policy. Built with **Next.js 16 (App Router)**, React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (prerenders every page)
npm start          # serve the production build
```

## Before you launch

Set your real domain so canonical links, social previews, the sitemap and robots.txt point to it:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Add it in your host's environment settings (e.g. Vercel → Project → Settings → Environment Variables). Without it, the site assumes `https://macedonlabs.com`.

## Where things live

| Path | What it is |
| --- | --- |
| `src/app/` | Routes. Each `page.tsx` sets its title, description and social preview. |
| `src/app/sitemap.ts`, `robots.ts` | Generated `/sitemap.xml` and `/robots.txt`. |
| `src/views/` | The page bodies (shared by the routes). |
| `src/components/` | Sections and UI pieces. |
| `src/data/` | All content: copy, plans, products, blog and security articles. |
| `src/lib/site.ts` | Site URL, name and default description. |
| `public/` | Images, brand files, `og.png` (default share image). |

## Adding content

- **Blog article:** add an entry to `src/data/blog.ts`.
- **Security guide:** add an entry to `src/data/security.ts` (or `series.ts` for the series).
- **Product:** add an entry to `src/data/products.ts`, with screenshots in `public/products/`.

New entries automatically get their own page, are prerendered at build time, and appear in the sitemap.
