'use client'

import { useEffect, useRef, useState } from 'react'
import { assets, testimonials } from '../data/content'
import { ArrowLeft, ArrowRight, Button, Eyebrow, Stars } from './ui'

export default function Testimonials() {
  if (testimonials.length === 0) return null
  return <TestimonialsSection />
}

function TestimonialsSection() {
  const track = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth
      setProgress(max > 0 ? el.scrollLeft / max : 0)
    }
    onScroll()
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [])

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector<HTMLElement>('[data-card]')
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 300) + 16), behavior: 'smooth' })
  }

  return (
    <section className="overflow-hidden bg-muted py-20 md:py-28">
      <div className="container-page">
        <Eyebrow className="mb-5">Kind words</Eyebrow>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="heading-lg max-w-[680px]">
            What <img src={assets.profile} alt="" className="inline-block h-[0.75em] align-middle" /> say about
            <br />
            clients <img src={assets.flower} alt="" className="inline-block h-[0.75em] align-middle" /> us
          </h2>
          <Button to="/pricing" className="self-start md:self-auto">
            Start your project
          </Button>
        </div>
      </div>

      <div
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 [scrollbar-width:none] md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((t) => (
          <figure
            key={t.name}
            data-card
            className="flex w-[85vw] max-w-[300px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-transparent bg-white p-6 transition-colors hover:border-brand-200 sm:w-[300px]"
          >
            <div>
              <span className="text-brand">
                <Stars className="size-3.5" />
              </span>
              <blockquote className="mt-4 text-[17px] leading-snug">{t.quote}</blockquote>
            </div>
            <figcaption className="mt-12">
              <img src={t.avatar} alt="" className="size-9 rounded-full" />
              <p className="mt-3 text-[14px] font-medium">{t.name}</p>
              <p className="text-[12px] text-neutral-500">{t.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="container-page mt-10 flex items-center justify-end gap-3">
        <div className="flex h-11 w-36 items-center rounded-full bg-white px-4">
          <div className="h-1 w-full rounded-full bg-neutral-200">
            <div
              className="h-1 rounded-full bg-brand transition-[width] duration-200"
              style={{ width: `${25 + progress * 75}%` }}
            />
          </div>
        </div>
        <button aria-label="Previous" onClick={() => scrollBy(-1)} className="flex size-11 items-center justify-center rounded-full bg-white transition-colors hover:bg-brand hover:text-white">
          <ArrowLeft className="size-4" />
        </button>
        <button aria-label="Next" onClick={() => scrollBy(1)} className="flex size-11 items-center justify-center rounded-full bg-white transition-colors hover:bg-brand hover:text-white">
          <ArrowRight className="size-4" />
        </button>
      </div>
    </section>
  )
}
