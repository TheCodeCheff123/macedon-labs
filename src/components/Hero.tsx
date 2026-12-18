import { mailto } from '../data/content'
import HeroFlow from './HeroFlow'
import { BrandMark, Button } from './ui'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-14 md:pt-[72px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_55%_at_50%_0%,rgb(150_56_245/0.10),transparent_70%)]"
      />
      <div className="relative container-page flex flex-col items-center text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/70 py-1.5 pr-4 pl-2 text-[13px] text-neutral-600 backdrop-blur">
          <span className="relative flex size-2 ml-1">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-300 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-brand" />
          </span>
          Now booking new projects — say hello
        </p>

        <h1 className="heading-xl max-sm:text-[clamp(32px,11vw,44px)]">
          <span className="block">Long-Term</span>
          <span className="flex items-center justify-center gap-[0.25em]">
            Product
            <BrandMark className="w-[0.9em]" />
            Partner
          </span>
        </h1>

        <p className="mt-7 max-w-[520px] text-[15px] leading-relaxed text-neutral-600 md:text-base">
          We’re a small team of designers and software engineers who get properly invested in what you’re building. Bring us
          your idea — even if it’s still rough — and we’ll design it, build it and ship it with you.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href={mailto('I have an idea')} className="min-w-[138px]">
            Tell us your idea
          </Button>
          <Button href="#pricing" variant="light" icon className="min-w-[138px]">
            See pricing
          </Button>
        </div>
      </div>

      <HeroFlow />
    </section>
  )
}
