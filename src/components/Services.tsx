'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { services, type ServiceIcon } from '../data/content'

function Icon({ name, color }: { name: ServiceIcon; color: string }) {
  const common = { fill: 'none', stroke: color, strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const paths: Record<ServiceIcon, ReactNode> = {
    uiux: (
      <>
        <rect x="2" y="4" width="15" height="11" rx="1.5" {...common} />
        <path d="M6 19h7M9.5 15v4" {...common} />
        <rect x="17" y="8" width="5" height="11" rx="1" {...common} />
      </>
    ),
    branding: (
      <>
        <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-1.3-1-1.5-1-2.6 0-.9.7-1.4 1.6-1.4H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z" {...common} />
        <circle cx="7.5" cy="11" r="1" {...common} />
        <circle cx="10" cy="7" r="1" {...common} />
        <circle cx="15" cy="7.5" r="1" {...common} />
      </>
    ),
    product: (
      <>
        <path d="M12 19l7-7 3 3-7 7-3-3z" {...common} />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" {...common} />
        <circle cx="11" cy="11" r="2" {...common} />
      </>
    ),
    engineering: (
      <>
        <rect x="3" y="3" width="18" height="6" rx="1.5" {...common} />
        <rect x="3" y="15" width="18" height="6" rx="1.5" {...common} />
        <path d="M7 6h.01M7 18h.01M12 9v6" {...common} />
      </>
    ),
    mobile: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" {...common} />
        <path d="M11 18h2" {...common} />
      </>
    ),
    web: (
      <>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" {...common} />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" className="size-7 shrink-0 md:size-9" aria-hidden>
      {paths[name]}
    </svg>
  )
}

/**
 * Scroll-pinned accordion: the section is tall, the content is sticky,
 * and the active service is derived from scroll progress.
 */
export default function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      const progress = Math.min(Math.max(-rect.top / total, 0), 0.999)
      setActive(Math.floor(progress * services.length))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={ref} className="relative" style={{ height: `${services.length * 80 + 20}vh` }}>
      <div className="sticky top-[108px] flex min-h-[calc(100vh-108px)] items-start py-10 md:py-16">
        <div className="container-page grid gap-8 md:grid-cols-[1fr_2fr]">
          <h2 className="heading-lg">
            What we’re
            <br />
            good at
          </h2>
          <ul className="space-y-3 md:space-y-5">
            {services.map((s, i) => {
              const isActive = i === active
              return (
                <li key={s.title}>
                  <button
                    onClick={() => {
                      const el = ref.current
                      if (!el) return
                      const total = el.offsetHeight - window.innerHeight
                      window.scrollTo({ top: el.offsetTop + (total * (i + 0.5)) / services.length, behavior: 'smooth' })
                    }}
                    className="flex w-full items-center gap-4 text-left md:gap-6 [&:hover_span]:text-neutral-600"
                  >
                    <span
                      className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 md:size-14 ${
                        isActive ? 'bg-brand-50' : 'bg-transparent'
                      }`}
                    >
                      <Icon name={s.icon} color={isActive ? '#9638f5' : '#a3a3a3'} />
                    </span>
                    <span
                      className={`text-[24px] leading-tight font-medium tracking-tight transition-colors duration-300 sm:text-[28px] md:text-[44px] ${
                        isActive ? 'text-ink' : 'text-neutral-400'
                      }`}
                    >
                      {s.title}
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-500 ease-out ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden pl-[60px] md:pl-20">
                      <p className="mt-3 max-w-[420px] text-[15px] leading-snug text-neutral-600 md:text-[17px]">{s.body}</p>
                      <p className="mt-4 max-w-[420px] text-[15px] leading-snug max-sm:hidden md:text-[17px]">{s.note}</p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
