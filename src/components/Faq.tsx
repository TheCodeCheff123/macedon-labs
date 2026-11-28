'use client'

import { useState } from 'react'
import { assets, faqs, mailto } from '../data/content'
import { Button, Chevron, Eyebrow } from './ui'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="scroll-mt-28 py-16 md:py-24">
      <div className="container-page grid gap-12 md:grid-cols-[1fr_380px] md:gap-20">
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow className="mb-5">Questions</Eyebrow>
          <h2 className="heading-lg">
            Book a <img src={assets.clover} alt="" className="inline-block h-[0.75em] align-middle" /> Free
            <br />
            20-Minute
            <br />
            Call
          </h2>
          <p className="mt-6 max-w-[420px] text-lg text-neutral-500">Here are the ones we hear most. If yours isn’t here, just ask — a real person will answer.</p>
          <Button href={mailto('Booking a free 20-minute call')} className="mt-8">
            Book a free call
          </Button>
        </div>

        <ul className="border-t border-neutral-200">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className="border-b border-neutral-200">
                <button
                  className={`flex w-full items-center justify-between gap-6 py-5 text-left text-[16px] transition-colors hover:text-brand ${isOpen ? 'text-brand' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {f.q}
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full transition-all ${
                      isOpen ? 'rotate-180 bg-brand text-white' : 'bg-neutral-100 text-ink'
                    }`}
                  >
                    <Chevron className="size-4" />
                  </span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-[14px] leading-relaxed text-neutral-600">
                    <span className="block pb-5">{f.a}</span>
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
