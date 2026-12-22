import { Fragment, type ReactNode } from 'react'
import Link from 'next/link'
import {
  collectionPath,
  formatDate,
  readTime,
  slugify,
  type Article,
  type Block,
  type Collection,
  type Cover,
} from '../data/articles'
import { seriesArticles, shippingSeries } from '../data/series'
import { ArrowRight } from './ui'

/** "Part 2 of 4" style label for series articles. */
export function partLabel(a: Article) {
  if (!a.series) return undefined
  const total = seriesArticles.filter((x) => x.series?.id === a.series!.id).length - 1
  return a.series.part === 0 ? 'Series intro' : `Part ${a.series.part} of ${total}`
}

/* ---------- Inline text: **bold**, `code` and [links](url) ---------- */
const linkPattern = /^\[([^\]]+)\]\(([^)\s]+)\)$/

/** Only web, email and same-site addresses become links. */
const safeHref = (href: string) => /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(href)

export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g)
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith('**') && p.endsWith('**')) return <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong>
        if (p.startsWith('`') && p.endsWith('`'))
          return (
            <code key={i} className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[0.9em] text-brand-700">
              {p.slice(1, -1)}
            </code>
          )
        const link = p.match(linkPattern)
        if (link && safeHref(link[2])) {
          const cls = 'font-medium text-brand underline decoration-brand/35 dark:text-brand-700 underline-offset-4 transition-colors hover:decoration-brand'
          if (link[2].startsWith('/')) return <Link key={i} href={link[2]} className={cls}>{link[1]}</Link>
          return (
            <a key={i} href={link[2]} target={link[2].startsWith('http') ? '_blank' : undefined} rel="noreferrer" className={cls}>
              {link[1]}
            </a>
          )
        }
        return <Fragment key={i}>{p}</Fragment>
      })}
    </>
  )
}

/* ---------- Generated cover art ---------- */
const patterns: Record<Cover['pattern'], string> = {
  dots: 'radial-gradient(rgb(255 255 255 / 0.28) 1.2px, transparent 1.2px) 0 0 / 18px 18px',
  grid: 'linear-gradient(rgb(255 255 255 / 0.12) 1px, transparent 1px) 0 0 / 28px 28px, linear-gradient(90deg, rgb(255 255 255 / 0.12) 1px, transparent 1px) 0 0 / 28px 28px',
  rings: 'repeating-radial-gradient(circle at 85% 110%, transparent 0 22px, rgb(255 255 255 / 0.14) 22px 23px)',
  lines: 'repeating-linear-gradient(-45deg, rgb(255 255 255 / 0.12) 0 1px, transparent 1px 14px)',
  waves: 'repeating-radial-gradient(ellipse at 50% -40%, transparent 0 18px, rgb(255 255 255 / 0.12) 18px 19px)',
}

export function ArticleCover({
  cover,
  collection,
  size = 'md',
  className = '',
  image,
  badge,
}: {
  cover: Cover
  collection: Collection
  size?: 'sm' | 'md' | 'lg'
  className?: string
  /** Artwork to show instead of the generated cover */
  image?: string
  /** Small label in the corner, e.g. "Part 2 of 4" */
  badge?: string
}) {
  if (image) {
    return (
      <div className={`relative isolate overflow-hidden bg-ink ${className}`}>
        <img
          src={image}
          alt=""
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-left transition-transform duration-[1.2s] ease-out group-hover:scale-105"
        />
        {badge && (
          <span className="absolute top-3 right-3 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] font-medium tracking-wide text-snow backdrop-blur">
            {badge}
          </span>
        )}
      </div>
    )
  }
  const security = collection === 'security'
  const glyphSize = { sm: 'text-[56px]', md: 'text-[clamp(64px,9vw,104px)]', lg: 'text-[clamp(84px,14vw,180px)]' }[size]
  return (
    <div
      className={`relative isolate overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${cover.from}, ${cover.to})` }}
      aria-hidden
    >
      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-110" style={{ background: patterns[cover.pattern] }} />
      {/* soft light */}
      <div className="absolute -top-1/3 -right-1/4 size-[80%] rounded-full bg-snow/20 blur-3xl" />
      {security && (
        <>
          <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.18)_0_1px,transparent_1px_3px)] mix-blend-overlay" />
          <span className="absolute top-4 left-4 font-mono text-[11px] tracking-wider text-snow/70">
            <span className="text-[#4ade80]">●</span> breach → patch
          </span>
        </>
      )}
      <span
        className={`absolute bottom-[6%] left-[6%] leading-none tracking-tight text-snow transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 ${glyphSize} ${
          security ? 'font-mono font-bold' : 'font-semibold'
        }`}
      >
        {cover.glyph}
      </span>
    </div>
  )
}

/* ---------- Cards ---------- */
export function ArticleMeta({ article, light }: { article: Article; light?: boolean }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-[13px] ${light ? 'text-snow/60' : 'text-neutral-500'}`}>
      <span className={`font-medium ${light ? 'text-brand-200' : 'text-brand'}`}>{article.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
      <span aria-hidden>·</span>
      <span>{readTime(article)} min read</span>
    </p>
  )
}

export function ArticleCard({ article, collection }: { article: Article; collection: Collection }) {
  return (
    <Link href={`${collectionPath[collection]}/${article.slug}`} className="group flex h-full flex-col">
      <ArticleCover cover={article.cover} collection={collection} image={article.image} badge={partLabel(article)} className="aspect-[16/10] rounded-2xl" />
      <div className="mt-5 flex flex-1 flex-col">
        <ArticleMeta article={article} />
        <h3 className="mt-2 text-[21px] leading-snug font-semibold tracking-tight text-balance transition-colors group-hover:text-brand">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-neutral-600">{article.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[14px] font-medium">
          Read article
          <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}

export function FeaturedArticleCard({ article, collection }: { article: Article; collection: Collection }) {
  return (
    <Link
      href={`${collectionPath[collection]}/${article.slug}`}
      className="group grid items-center gap-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white p-3 transition-all duration-500 hover:border-brand-200 hover:shadow-[0_30px_60px_-30px_rgb(150_56_245/0.35)] md:grid-cols-[1.25fr_1fr] md:gap-10"
    >
      <ArticleCover cover={article.cover} collection={collection} image={article.image} badge={partLabel(article)} size="lg" className="aspect-[16/10] rounded-2xl" />
      <div className="px-3 pb-5 md:px-0 md:pr-8 md:pb-0">
        <span className="mb-4 inline-block rounded-full bg-brand-50 px-3 py-1 text-[12px] font-medium text-brand-700">Featured</span>
        <ArticleMeta article={article} />
        <h2 className="mt-3 text-[28px] leading-[1.1] font-semibold tracking-tight text-balance transition-colors group-hover:text-brand md:text-[38px]">
          {article.title}
        </h2>
        <p className="mt-4 text-[16px] leading-relaxed text-neutral-600">{article.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium">
          Read article
          <span className="flex size-8 items-center justify-center rounded-full bg-ink text-snow transition-colors duration-300 group-hover:bg-brand">
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </span>
      </div>
    </Link>
  )
}

/* ---------- Body ---------- */
function Callout({ title, children, tone = 'tip' }: { title: string; children: ReactNode; tone?: 'tip' | 'warn' }) {
  const warn = tone === 'warn'
  return (
    <aside
      className={`my-8 rounded-2xl border-l-4 p-5 md:p-6 ${warn ? 'border-[#f59e0b] bg-[#fffbeb] dark:bg-[#f59e0b]/10' : 'border-brand bg-brand-50'}`}
    >
      <p className={`flex items-center gap-2 text-[15px] font-semibold ${warn ? 'text-[#92400e] dark:text-[#fcd34d]' : 'text-brand-700'}`}>
        <span aria-hidden>{warn ? '⚠︎' : '✦'}</span>
        {title}
      </p>
      <p className="mt-2 text-[16px] leading-relaxed text-neutral-700">{children}</p>
    </aside>
  )
}

function BlockView({ b, currentSlug }: { b: Block; currentSlug?: string }) {
  switch (b.t) {
    case 'p':
      return (
        <p className="my-5 text-[17px] leading-[1.75] text-neutral-700">
          <Rich text={b.text} />
        </p>
      )
    case 'h2':
      return (
        <h2 id={slugify(b.text)} className="mt-12 mb-4 scroll-mt-32 text-[26px] leading-tight font-semibold tracking-tight md:text-[30px]">
          {b.text}
        </h2>
      )
    case 'h3':
      return <h3 className="mt-8 mb-3 text-[20px] font-semibold tracking-tight">{b.text}</h3>
    case 'ul':
      return (
        <ul className="my-5 space-y-3">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3 text-[17px] leading-[1.7] text-neutral-700">
              <span className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ul>
      )
    case 'ol':
      return (
        <ol className="my-6 space-y-4" start={b.start}>
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-4 text-[17px] leading-[1.7] text-neutral-700">
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[13px] font-semibold text-brand-700">
                {i + (b.start ?? 1)}
              </span>
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ol>
      )
    case 'quote':
      return (
        <blockquote className="my-10 border-l-2 border-brand pl-6 text-[24px] leading-snug font-medium tracking-tight text-ink md:text-[28px]">
          “<Rich text={b.text} />”
        </blockquote>
      )
    case 'callout':
      return (
        <Callout title={b.title} tone={b.tone}>
          <Rich text={b.text} />
        </Callout>
      )
    case 'table':
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-neutral-200">
          <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
            <thead className="bg-neutral-50">
              <tr>
                {b.head.map((h) => (
                  <th key={h} className="px-5 py-3.5 text-[13px] font-semibold tracking-wide text-neutral-500 uppercase">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-neutral-200 align-top">
                  {r.map((c, j) => (
                    <td key={j} className={`px-5 py-4 leading-relaxed ${j === 0 ? 'font-semibold whitespace-nowrap text-brand-700' : j === 1 ? 'font-medium text-ink' : 'text-neutral-700'}`}>
                      <Rich text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    case 'timeline':
      return (
        <div className="my-10">
          <div className="mb-4 hidden grid-cols-[110px_1fr_1fr] gap-4 text-[12px] font-semibold tracking-wider uppercase sm:grid">
            <span />
            <span className="text-[#b91c1c] dark:text-[#fca5a5]">✗ {b.labels[0]}</span>
            <span className="text-[#15803d] dark:text-[#86efac]">✓ {b.labels[1]}</span>
          </div>
          <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-neutral-200 sm:before:hidden">
            {b.items.map((it) => (
              <li key={it.when} className="relative grid gap-3 pl-7 sm:grid-cols-[110px_1fr_1fr] sm:gap-4 sm:pl-0">
                <span className="absolute top-1.5 left-0 size-[15px] rounded-full border-4 border-white bg-brand shadow sm:hidden" />
                <div>
                  <p className="font-mono text-[13px] font-semibold text-brand-700">{it.when}</p>
                  <p className="text-[15px] font-semibold text-ink">{it.title}</p>
                </div>
                <div className="rounded-xl border border-[#fecaca] bg-[#fef2f2] dark:border-[#ef4444]/30 dark:bg-[#ef4444]/10 p-4 text-[15px] leading-relaxed text-neutral-700">
                  <p className="mb-1 text-[11px] font-semibold tracking-wider text-[#b91c1c] dark:text-[#fca5a5] uppercase sm:hidden">✗ {b.labels[0]}</p>
                  {it.without}
                </div>
                <div className="rounded-xl border border-[#bbf7d0] bg-[#f0fdf4] dark:border-[#22c55e]/30 dark:bg-[#22c55e]/10 p-4 text-[15px] leading-relaxed text-neutral-700">
                  <p className="mb-1 text-[11px] font-semibold tracking-wider text-[#15803d] dark:text-[#86efac] uppercase sm:hidden">✓ {b.labels[1]}</p>
                  {it.with}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )
    case 'image':
      return (
        <figure className="my-8">
          <img src={b.src} alt={b.alt} loading="lazy" className="w-full rounded-2xl" />
          {b.caption && <figcaption className="mt-3 text-center text-[14px] text-neutral-500">{b.caption}</figcaption>}
        </figure>
      )
    case 'series':
      return <SeriesNav currentSlug={currentSlug} />
    case 'code':
      return (
        <pre className="my-6 overflow-x-auto rounded-xl bg-ink p-5 font-mono text-[14px] leading-relaxed text-[#e5e5e5]">
          <code>{b.text}</code>
        </pre>
      )
  }
}

export function ArticleBody({ blocks, currentSlug }: { blocks: Block[]; currentSlug?: string }) {
  return (
    <div>
      {blocks.map((b, i) => (
        <BlockView key={i} b={b} currentSlug={currentSlug} />
      ))}
    </div>
  )
}

/** List of every part in the series, highlighting the one you're on. */
export function SeriesNav({ currentSlug }: { currentSlug?: string }) {
  return (
    <nav aria-label={`${shippingSeries.title} series`} className="my-8 overflow-hidden rounded-2xl border border-neutral-200">
      <p className="flex items-center justify-between bg-ink px-5 py-3 font-mono text-[12px] tracking-wider text-snow/70 uppercase">
        <span>
          <span className="text-brand-300">●</span> {shippingSeries.title}
        </span>
        <span>{seriesArticles.length - 1} parts</span>
      </p>
      <ol>
        {seriesArticles.map((a) => {
          const current = a.slug === currentSlug
          const label = a.series!.part === 0 ? 'Intro' : `Part ${a.series!.part}`
          const title = a.title.replace(/^Part \d+ — /, '').replace(/^Shipping Without a Shield: /, '')
          return (
            <li key={a.slug} className="border-t border-neutral-200 first:border-t-0">
              <Link
                href={`${collectionPath.security}/${a.slug}`}
                aria-current={current ? 'page' : undefined}
                className={`group flex items-center gap-4 px-5 py-3.5 transition-colors ${current ? 'bg-brand-50' : 'hover:bg-neutral-50'}`}
              >
                <span className={`w-14 shrink-0 font-mono text-[12px] font-semibold ${current ? 'text-brand' : 'text-neutral-400'}`}>{label}</span>
                <span className={`flex-1 text-[15px] leading-snug ${current ? 'font-semibold text-ink' : 'text-neutral-700 group-hover:text-ink'}`}>
                  {title.charAt(0).toUpperCase() + title.slice(1)}
                </span>
                {current ? (
                  <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-[11px] font-medium text-snow">Reading</span>
                ) : (
                  <ArrowRight className="size-3.5 shrink-0 text-neutral-400 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
                )}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
