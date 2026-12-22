import Link from 'next/link'
import { collectionPath } from '../data/articles'
import { seriesArticles, shippingSeries } from '../data/series'
import { ArrowRight, Eyebrow, Reveal } from './ui'

/** Short part titles, e.g. "The speed vs. security trap". */
const shortTitle = (t: string) => t.replace(/^Part \d+ — /, '').split(':')[0]

/**
 * Compact showcase for the "Shipping Without a Shield" series.
 * Used on the home page and at the top of Breach to Patch.
 */
export default function SeriesSpotlight({ variant = 'home' }: { variant?: 'home' | 'page' }) {
  const intro = seriesArticles[0]
  const parts = seriesArticles.slice(1)
  if (!intro) return null
  const href = (slug: string) => `${collectionPath.security}/${slug}`

  return (
    <section className={variant === 'home' ? 'py-20 md:py-24' : 'pt-14 md:pt-20'}>
      <div className="container-page">
        {variant === 'home' && (
          <Reveal className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow className="mb-3">From Breach to Patch</Eyebrow>
              <h2 className="text-[30px] leading-tight font-semibold tracking-tight md:text-[40px]">Security, explained like a human would.</h2>
            </div>
            <Link href={collectionPath.security} className="group inline-flex items-center gap-1.5 text-[15px] font-medium hover:text-brand">
              All security guides
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        )}

        <Reveal>
          <article className="group relative isolate grid overflow-hidden rounded-3xl bg-ink text-snow ring-1 ring-snow/5 transition-shadow duration-500 hover:shadow-[0_30px_70px_-30px_rgb(150_56_245/0.6)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
            {/* soft brand glow */}
            <span aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 -z-10 size-80 rounded-full bg-brand/30 blur-3xl transition-opacity duration-500 group-hover:opacity-80" />

            {/* Thumbnail */}
            <Link href={href(intro.slug)} aria-label={`Read ${shippingSeries.title}`} className="relative block overflow-hidden md:m-3 md:rounded-2xl">
              <img
                src={shippingSeries.thumb}
                alt={`${shippingSeries.title} — ${shippingSeries.subtitle}`}
                className="aspect-[2000/1266] size-full object-cover object-left transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] md:aspect-auto"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase backdrop-blur">
                <span className="size-1.5 animate-pulse rounded-full bg-[#4ade80]" />
                {parts.length}-part series
              </span>
            </Link>

            {/* Copy */}
            <div className="flex flex-col p-6 md:py-8 md:pr-8 md:pl-5">
              <p className="font-mono text-[11px] tracking-wider text-brand-200 uppercase">CyberSec series</p>
              <h3 className="mt-2 text-[26px] leading-tight font-semibold tracking-tight md:text-[30px]">{shippingSeries.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-snow/60">{shippingSeries.subtitle}</p>

              <ol className="mt-5 space-y-0.5">
                {parts.map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={href(a.slug)}
                      className="group/part -mx-2 flex items-center gap-3 rounded-lg px-2 py-1.5 text-[14px] text-snow/75 transition-colors hover:bg-snow/5 hover:text-snow"
                    >
                      <span className="font-mono text-[11px] text-brand-300">0{a.series!.part}</span>
                      <span className="flex-1 truncate">{shortTitle(a.title)}</span>
                      <ArrowRight className="size-3 shrink-0 -translate-x-1 opacity-0 transition-all group-hover/part:translate-x-0 group-hover/part:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ol>

              <Link
                href={href(intro.slug)}
                className="mt-6 inline-flex items-center gap-2 self-start rounded-lg bg-white px-5 py-3 text-[14px] font-medium text-ink transition-colors hover:bg-brand hover:text-snow"
              >
                Start reading
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
