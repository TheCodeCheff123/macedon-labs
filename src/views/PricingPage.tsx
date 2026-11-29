'use client'

import { useState } from 'react'
import CompareTable from '../components/CompareTable'
import Cta from '../components/Cta'
import Faq from '../components/Faq'
import { PlanGrid, PlanTabs, plansFor, type PlanModel } from '../components/Pricing'
import Testimonials from '../components/Testimonials'
import { AnimatedWords, BrandMark, Reveal } from '../components/ui'
import { brandCompare, fixedCompare, retainerCompare } from '../data/content'

export default function PricingPage() {
  const [model, setModel] = useState<PlanModel>('retainer')

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(60%_55%_at_50%_0%,rgb(150_56_245/0.10),transparent_70%)]"
        />
        <div className="relative container-page flex flex-col items-center text-center">
          <h1 className="heading-xl">
            <span className="block">
              <AnimatedWords text="Honest pricing." />
            </span>
            <span className="flex items-center justify-center">
              <AnimatedWords text="Flexible" start={180} />
              <span className="word-up mr-[0.22em] inline-block" style={{ animationDelay: '260ms' }}>
                <BrandMark className="w-[0.85em]" />
              </span>
              <AnimatedWords text="plans." start={330} />
            </span>
          </h1>
          <p className="word-up mt-7 max-w-[440px] text-[15px] leading-relaxed text-neutral-600 md:text-base" style={{ animationDelay: '450ms' }}>
            Real numbers, nothing hidden. Pick what fits today — you can always change it as your idea grows.
          </p>
          <div className="word-up mt-8" style={{ animationDelay: '550ms' }}>
            <PlanTabs value={model} onChange={setModel} />
          </div>
        </div>

        <div className="container-page">
          <PlanGrid model={model} detailed />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <Reveal className="container-page">
          <div key={model} className="tab-swap">
            <CompareTable plans={plansFor(model)} data={{ retainer: retainerCompare, fixed: fixedCompare, brand: brandCompare }[model]} />
          </div>
        </Reveal>
      </section>

      <Testimonials />
      <Cta />
      <Faq />
    </>
  )
}
