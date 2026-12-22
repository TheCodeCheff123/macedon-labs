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
| `content/` | Posts, products, case studies and image choices, as JSON. |
| `src/data/` | Site copy and plans, and the types that describe `content/`. |
| `src/lib/site.ts` | Site URL, name and default description. |
| `public/` | Images, brand files, `og.png` (default share image). |

## Adding content

Posts, products, case studies and replaceable images live in `content/*.json`. The studio (`src/studio`, with its server in
`functions/api/studio`) edits these files by committing to `main`, so **pull before you edit them by hand**. It needs two secrets in
Cloudflare Pages, `STUDIO_PASSWORD` and `GITHUB_TOKEN` (fine-grained, this repo only, Contents: Read and write). Never commit either.

- **Blog article:** add an entry to `content/blog.json`.
- **Security guide:** add an entry to `content/security.json` (series parts also have a `series` field).
- **Product:** add an entry to `content/products.json`, with screenshots in `public/products/`.

New entries automatically get their own page, are prerendered at build time, and appear in the sitemap.
