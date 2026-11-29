import type React from 'react'
import Link from 'next/link'
import { products, SDG, statusLabel, type Product, type ProductStatus, type SdgNumber } from '../data/products'
import { ArrowRight, BrandMark, Eyebrow, Reveal } from './ui'

export function StatusPill({ status, dark }: { status: ProductStatus; dark?: boolean }) {
  const dot = { live: 'bg-[#22c55e]', almost: 'bg-[#f59e0b]', building: 'bg-brand' }[status]
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-medium backdrop-blur ${
        dark ? 'bg-snow/10 text-snow' : 'bg-white/80 text-ink ring-1 ring-black/5'
      }`}
    >
      <span className="relative flex size-2">
        {status !== 'building' && <span className={`absolute inline-flex size-full animate-ping rounded-full opacity-70 ${dot}`} />}
        <span className={`relative inline-flex size-2 rounded-full ${dot}`} />
      </span>
      {statusLabel[status]}
    </span>
  )
}

export function SdgBadge({ goal, compact }: { goal: SdgNumber; compact?: boolean }) {
  const g = SDG[goal]
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md py-1 pr-2 pl-1 text-[11px] font-semibold"
      // Light pastel of the official SDG colour (same in both themes), with the goal colour deepened for the text.
      style={{
        background: `color-mix(in srgb, ${g.color} 22%, #fff)`,
        color: `color-mix(in srgb, ${g.color} 70%, #000)`,
      }}
      title={`UN SDG ${goal}: ${g.name}`}
    >
      <span className="flex h-4 min-w-4 items-center justify-center rounded px-1 text-[10px] font-bold text-snow" style={{ background: g.color }}>
        {goal}
      </span>
      {compact ? `SDG ${goal}` : g.name}
    </span>
  )
}

export function ExternalIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Screenshot inside a browser frame. */
export function BrowserShot({ src, alt, dark, className = '' }: { src: string; alt: string; dark?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl shadow-[0_30px_60px_-25px_rgba(10,10,10,0.45)] ring-1 ${dark ? 'bg-[#16161d] ring-snow/10' : 'bg-white ring-black/5'} ${className}`}>
      <div className={`flex items-center gap-1.5 px-3 py-2 ${dark ? 'border-b border-snow/10' : 'border-b border-neutral-100'}`}>
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="block w-full" />
    </div>
  )
}

/** Compact product card — same size for live and in-progress products. */
function ProductCard({ p, index }: { p: Product; index: number }) {
  const shot = p.gallery?.[0]
  const building = p.status === 'building'
  return (
    <Reveal delay={index * 90} className="h-full min-w-0">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-neutral-200/60 hover:shadow-[0_24px_60px_-32px_var(--glow)]" style={{ '--glow': `color-mix(in srgb, ${p.accent} 45%, transparent)` } as React.CSSProperties}>
        {/* Preview */}
        <div className="relative aspect-[4/3] overflow-hidden" style={{ background: p.tint }}>
          <span
            aria-hidden
            className="pointer-events-none absolute -top-14 -right-14 size-48 rounded-full opacity-[0.18] blur-3xl transition-opacity duration-700 group-hover:opacity-30"
            style={{ background: p.accent }}
          />
          {shot && !building ? (
            // Screenshot peeking in from the bottom-right
            <div className="absolute top-[22%] left-[9%] w-[118%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[4%] group-hover:-translate-y-[4%]">
              <div className={`overflow-hidden rounded-tl-xl shadow-[0_20px_40px_-15px_rgba(10,10,10,0.5)] ring-1 ${p.dark ? 'ring-snow/10' : 'ring-black/5'}`}>
                <div className={`flex gap-1 px-2.5 py-1.5 ${p.dark ? 'bg-[#16161d]' : 'bg-white'}`}>
                  <span className="size-1.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-1.5 rounded-full bg-[#febc2e]" />
                  <span className="size-1.5 rounded-full bg-[#28c840]" />
                </div>
                <img src={shot.src} alt={shot.alt} loading="lazy" className="block w-full" />
              </div>
            </div>
          ) : (
            // In progress: big initial on moving stripes
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                aria-hidden
                className="absolute inset-0 animate-[stripes_1.6s_linear_infinite] bg-[length:22px_22px] opacity-[0.12]"
                style={{ backgroundImage: `repeating-linear-gradient(-45deg, ${p.accent} 0 7px, transparent 7px 15px)` }}
              />
              <span
                className="relative flex size-20 items-center justify-center rounded-2xl text-[40px] font-semibold text-snow shadow-[0_14px_28px_-14px_var(--glow)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                style={{ background: p.accent }}
              >
                {p.name[0]}
              </span>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <StatusPill status={p.status} dark={p.dark} />
          </div>
        </div>

        {/* Copy */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="flex items-center gap-2 text-[20px] font-semibold tracking-tight">
            <span className="size-2.5 rounded-full" style={{ background: p.accent }} />
            {p.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[14px] leading-snug text-neutral-600">{p.tagline}</p>

          {p.sdgs && (
            <div className="mt-3 flex flex-wrap gap-1">
              {p.sdgs.map((s) => (
                <SdgBadge key={s.goal} goal={s.goal} compact />
              ))}
            </div>
          )}

          <div className="mt-auto flex h-12 items-end justify-between gap-3 text-[13px] font-medium">
            {/* Stretched link: the whole card opens the product page */}
            <Link href={`/products/${p.slug}`} className="inline-flex h-[26px] items-center gap-1.5 after:absolute after:inset-0 after:content-[''] group-hover:text-brand">
              {building ? 'Peek inside' : 'Case study'}
              <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {p.url && (
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="relative z-10 inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 text-neutral-600 transition-colors hover:border-ink hover:text-ink"
              >
                {p.status === 'live' ? 'Live site' : 'Preview'}
                <ExternalIcon className="size-3" />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Shipped() {
  return (
    <section id="shipped" className="scroll-mt-28 py-20 md:py-24">
      <div className="container-page">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow className="mb-3">Our own products</Eyebrow>
            <h2 className="text-[34px] leading-tight font-semibold tracking-tight md:text-[44px]">
              What we’ve <BrandMark className="w-[0.8em]" /> shipped
            </h2>
          </div>
          <p className="max-w-[380px] text-[15px] leading-relaxed text-neutral-600">
            We don’t just build for clients — we design, engineer and ship our own products too, each one starting with a real problem.
          </p>
        </Reveal>

        {/* Phones: swipeable row. Tablet+: grid. */}
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {products.map((p, i) => (
            <div key={p.slug} className="w-[74vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none">
              <ProductCard p={p} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
