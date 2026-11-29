# MacedonLabs website (Next.js)

Marketing site for MacedonLabs — home, pricing, our work, blog, Breach to Patch security guides, product case studies and privacy policy. Built with **Next.js 16 (App Router)**, React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export: plain HTML in out/
npx serve out      # preview the exported site locally
```

## Deploying (Cloudflare Pages)

The site is a static export, so Cloudflare Pages serves the `out/` folder as-is. Project settings:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | from `.node-version` (22) |

Push to `main` and Cloudflare builds and deploys the newest commit. Don't use **Retry deployment** on an old failed
deployment: it rebuilds that old commit, not the latest code.

## Site URL

Canonical links, social previews, the sitemap and robots.txt default to `https://macedonlabs.pages.dev`. When a custom
domain is connected, set it in Cloudflare (Settings → Variables and Secrets) and redeploy:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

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
