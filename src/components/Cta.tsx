import { assets, mailto } from '../data/content'
import { BrandMark } from './ui'

export default function Cta() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 via-neutral-50 to-brand-100 p-7 md:p-12">
          <img
            src={assets.ctaGrid}
            alt=""
            className="pointer-events-none absolute top-0 right-0 h-full w-auto opacity-80 dark:opacity-25 dark:invert"
          />
          <p className="relative max-w-[460px] text-[15px] text-neutral-600 md:text-base">
            Got an idea you can’t stop thinking about? We’d love to hear it. Twenty minutes, no pitch deck, no pressure — just a
            real conversation about what you want to build.
          </p>
          <div className="relative mt-16 flex flex-col gap-8 md:mt-28 md:flex-row md:items-end md:justify-between">
            <h2 className="heading-lg">
              Let’s <img src={assets.molecule} alt="" className="inline-block h-[0.85em] align-middle" /> build
              <br />
              something you’re
              <br />
              proud <BrandMark className="w-[0.85em] -translate-y-[0.05em]" /> of.
            </h2>
            <a
              href={mailto('Booking a free 20-minute call')}
              className="self-start rounded-lg bg-brand px-6 py-3.5 text-center text-[15px] font-medium text-snow shadow-[0_10px_30px_-10px_rgb(150_56_245/0.7)] transition-colors hover:bg-brand-600 md:self-auto"
            >
              Book a free call
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
