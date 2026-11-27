import { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Cta from '../components/Cta'
import { BrowserShot, ExternalIcon, SdgBadge, StatusPill } from '../components/Shipped'
import { ArrowLeft, ArrowRight, Reveal } from '../components/ui'
import { BRAND_NAME, mailto } from '../data/content'
import { products, SDG, type Product } from '../data/products'

/** Full-screen image viewer with keyboard support. */
function Lightbox({ items, index, onClose, onMove }: { items: NonNullable<Product['gallery']>; index: number; onClose: () => void; onMove: (d: 1 | -1) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onMove(1)
      if (e.key === 'ArrowLeft') onMove(-1)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose, onMove])

  const item = items[index]
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm [animation:fade-in_0.25s_ease-out]"
      onClick={onClose}
    >
      <img
        key={item.src}
        src={item.src}
        alt={item.alt}
        className={`max-h-[85vh] rounded-xl object-contain shadow-2xl [animation:zoom-in_0.35s_cubic-bezier(0.22,1,0.36,1)] ${item.kind === 'mobile' ? 'max-w-[min(90vw,420px)]' : 'max-w-[92vw]'}`}
        onClick={(e) => e.stopPropagation()}
      />
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-[13px] text-white">
        {item.alt} · {index + 1}/{items.length}
      </p>
      <button aria-label="Close" onClick={onClose} className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20">
        ×
      </button>
      {items.length > 1 && (
        <>
          <button
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation()
              onMove(-1)
            }}
            className="absolute top-1/2 left-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ArrowLeft className="size-5" />
          </button>
          <button
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation()
              onMove(1)
            }}
            className="absolute top-1/2 right-4 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ArrowRight className="size-5" />
          </button>
        </>
      )}
    </div>
  )
}

function Gallery({ p }: { p: Product }) {
  const items = p.gallery ?? []
  const [open, setOpen] = useState<number | null>(null)
  const move = useCallback((d: 1 | -1) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])
  if (items.length === 0) return null

  const desktop = items.filter((g) => g.kind === 'desktop')
  const mobile = items.filter((g) => g.kind === 'mobile')
  return (
    <section className="py-16 md:py-24" style={{ background: p.tint }}>
      <div className="container-page">
        <Reveal>
          <h2 className={`text-[32px] font-semibold tracking-tight md:text-[40px] ${p.dark ? 'text-white' : ''}`}>Gallery</h2>
          <p className={`mt-2 text-[15px] ${p.dark ? 'text-white/60' : 'text-neutral-600'}`}>Tap any screen to see it full size.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr_0.55fr]">
          {desktop.map((g, i) => (
            <Reveal key={g.src} delay={i * 100} className={i === 0 ? 'lg:col-span-2' : ''}>
              <button onClick={() => setOpen(items.indexOf(g))} className="group block w-full text-left" aria-label={`Open: ${g.alt}`}>
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.01]">
                  <BrowserShot src={g.src} alt={g.alt} dark={p.dark} />
                </div>
                <p className={`mt-3 text-[13px] ${p.dark ? 'text-white/60' : 'text-neutral-600'}`}>{g.alt}</p>
              </button>
            </Reveal>
          ))}
          {mobile.map((g, i) => (
            <Reveal key={g.src} delay={(desktop.length + i) * 100} className="lg:row-span-2 lg:row-start-1 lg:col-start-3">
              <button onClick={() => setOpen(items.indexOf(g))} className="group mx-auto block w-full max-w-[280px]" aria-label={`Open: ${g.alt}`}>
                <div className="rounded-[34px] bg-ink p-2 shadow-[0_30px_60px_-25px_rgba(10,10,10,0.5)] transition-transform duration-500 group-hover:-translate-y-1">
                  <img src={g.src} alt={g.alt} loading="lazy" className="block w-full rounded-[26px]" />
                </div>
                <p className={`mt-3 text-center text-[13px] ${p.dark ? 'text-white/60' : 'text-neutral-600'}`}>{g.alt}</p>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox items={items} index={open} onClose={() => setOpen(null)} onMove={move} />}
    </section>
  )
}

export default function ProductPage() {
  const { slug } = useParams()
  const p = products.find((x) => x.slug === slug)

  useEffect(() => {
    document.title = p ? `${p.name} — ${BRAND_NAME}` : BRAND_NAME
    return () => {
      document.title = `${BRAND_NAME} — Design partner for founders`
    }
  }, [p])

  const back = (
    <Link to="/#shipped" className="group inline-flex items-center gap-2 text-[14px] text-neutral-500 transition-colors hover:text-brand">
      <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
      Everything we’ve shipped
    </Link>
  )

  if (!p) {
    return (
      <section className="container-page py-32 text-center">
        <h1 className="heading-lg">We couldn’t find that project.</h1>
        <div className="mt-8">{back}</div>
      </section>
    )
  }

  const idx = products.indexOf(p)
  const next = products[(idx + 1) % products.length]
  const building = p.status === 'building'

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-10 md:pt-14">
        <span aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full opacity-25 blur-3xl" style={{ background: p.accent }} />
        <div className="relative container-page">
          <div className="word-up">{back}</div>
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="word-up flex flex-wrap items-center gap-3" style={{ animationDelay: '80ms' }}>
                <StatusPill status={p.status} />
                {p.sdgs?.map((s) => <SdgBadge key={s.goal} goal={s.goal} compact />)}
              </div>
              <h1 className="word-up mt-5 flex items-center gap-4 text-[clamp(3rem,9vw,7rem)] leading-[0.95] font-semibold tracking-tight" style={{ animationDelay: '140ms' }}>
                <span className="size-[0.32em] shrink-0 rounded-full" style={{ background: p.accent }} />
                {p.name}
              </h1>
              <p className="word-up mt-5 max-w-[640px] text-[20px] leading-snug text-neutral-700 md:text-[24px]" style={{ animationDelay: '220ms' }}>
                {p.tagline}
              </p>
            </div>
            <div className="word-up flex flex-wrap gap-3" style={{ animationDelay: '300ms' }}>
              {p.url && (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-lg bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-brand"
                >
                  {p.status === 'live' ? 'Visit live site' : 'See the preview'}
                  <ExternalIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              <a href={mailto(`Building something like ${p.name}`)} className="inline-flex items-center rounded-lg border border-neutral-300 px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand">
                Build something like this
              </a>
            </div>
          </div>

          {p.gallery?.[0] && (
            <div className="word-up mt-12 rounded-3xl p-4 sm:p-8 md:p-12" style={{ background: p.tint, animationDelay: '380ms' }}>
              <BrowserShot src={p.gallery[0].src} alt={p.gallery[0].alt} dark={p.dark} />
            </div>
          )}
        </div>
      </section>

      {building ? (
        <section className="container-page py-20 md:py-28">
          <div className="mx-auto max-w-[640px] rounded-3xl border border-dashed border-neutral-300 p-10 text-center">
            <p className="text-[13px] font-medium tracking-wider text-brand uppercase">In the lab</p>
            <h2 className="mt-3 text-[30px] font-semibold tracking-tight">We’re building {p.name} right now.</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-neutral-600">{p.summary}</p>
          </div>
        </section>
      ) : (
        <>
          {/* Overview */}
          <section className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-wider text-brand uppercase">The problem</p>
              <p className="mt-4 text-[22px] leading-snug font-medium tracking-tight text-balance md:text-[28px]">{p.problem}</p>
              <p className="mt-6 text-[17px] leading-relaxed text-neutral-600">{p.summary}</p>
            </Reveal>
            <Reveal delay={120}>
              <dl className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
                {p.facts?.map((f) => (
                  <div key={f.label} className="flex justify-between gap-6 p-5">
                    <dt className="text-[14px] text-neutral-500">{f.label}</dt>
                    <dd className="text-right text-[14px] font-medium">{f.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 p-5">
                  <dt className="text-[14px] text-neutral-500">Made by</dt>
                  <dd className="text-right text-[14px] font-medium">{BRAND_NAME}</dd>
                </div>
              </dl>
            </Reveal>
          </section>

          {/* How it works */}
          {p.steps && (
            <section className="bg-muted py-20 md:py-24">
              <div className="container-page">
                <Reveal>
                  <h2 className="text-[32px] font-semibold tracking-tight md:text-[40px]">How it works</h2>
                </Reveal>
                <ol className="mt-10 grid gap-4 md:grid-cols-3">
                  {p.steps.map((s, i) => (
                    <Reveal as="li" key={s.title} delay={i * 120}>
                      <div className="h-full rounded-2xl bg-white p-7">
                        <span className="flex size-10 items-center justify-center rounded-full text-[15px] font-semibold text-white" style={{ background: p.accent }}>
                          {i + 1}
                        </span>
                        <h3 className="mt-5 text-[20px] font-semibold tracking-tight">{s.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{s.text}</p>
                      </div>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {/* Features */}
          {p.features && (
            <section className="container-page py-20 md:py-24">
              <Reveal>
                <h2 className="text-[32px] font-semibold tracking-tight md:text-[40px]">What makes it work</h2>
              </Reveal>
              <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {p.features.map((f, i) => (
                  <Reveal key={f.title} delay={(i % 2) * 100}>
                    <div className="border-t border-neutral-200 pt-6">
                      <h3 className="flex items-center gap-2.5 text-[19px] font-semibold">
                        <span className="size-2 rounded-full" style={{ background: p.accent }} />
                        {f.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-neutral-600">{f.text}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* SDGs */}
          {p.sdgs && (
            <section className="container-page pb-20 md:pb-24">
              <Reveal>
                <h2 className="text-[32px] font-semibold tracking-tight md:text-[40px]">The goals it moves forward</h2>
                <p className="mt-2 max-w-[620px] text-[16px] text-neutral-600">
                  How {p.name} contributes to the United Nations Sustainable Development Goals.
                </p>
              </Reveal>
              <div className={`mt-10 grid gap-4 ${p.sdgs.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
                {p.sdgs.map((s, i) => (
                  <Reveal key={s.goal} delay={i * 120}>
                    <div className="h-full overflow-hidden rounded-2xl text-white" style={{ background: SDG[s.goal].color }}>
                      <div className="p-7">
                        <p className="text-[56px] leading-none font-bold">{s.goal}</p>
                        <p className="mt-2 text-[18px] font-semibold">{SDG[s.goal].name}</p>
                        <p className="mt-4 text-[15px] leading-relaxed text-white/90">{s.how}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          <Gallery p={p} />
        </>
      )}

      {/* Next project */}
      <section className="container-page py-16 md:py-20">
        <Link to={`/products/${next.slug}`} className="group flex items-center justify-between gap-6 rounded-3xl border border-neutral-200 p-7 transition-colors hover:border-brand md:p-10">
          <div>
            <p className="text-[13px] text-neutral-500">Next project</p>
            <p className="mt-1 flex items-center gap-3 text-[32px] font-semibold tracking-tight md:text-[44px]">
              <span className="size-3 rounded-full" style={{ background: next.accent }} />
              {next.name}
            </p>
          </div>
          <span className="flex size-14 items-center justify-center rounded-full bg-ink text-white transition-all duration-300 group-hover:bg-brand group-hover:-rotate-45">
            <ArrowRight className="size-5" />
          </span>
        </Link>
      </section>

      <Cta />
    </>
  )
}
