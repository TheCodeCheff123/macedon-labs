import { assets, clientLogos, whyPoints } from '../data/content'
import { Eyebrow } from './ui'

export default function FounderFit() {
  const loop = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos]
  return (
    <section className="py-16 md:py-20">
      <div className="container-page">
        <Eyebrow className="mb-5">Who we work with</Eyebrow>
        <div className="grid items-start gap-2 md:grid-cols-2 md:gap-0">
          <h2 className="heading-lg">
            From
            <br />
            early-stage <span className="whitespace-nowrap">to <img src={assets.star} alt="" className="inline-block h-[0.8em] align-middle" /></span>
            <br />
            startups
          </h2>
          <h2 className="heading-lg">
            Fortune
            <br />
            500
            <br />
            companies
          </h2>
        </div>

        <div className="mt-12 border-t border-neutral-200 pt-6">
          <Eyebrow className="text-lg md:text-xl">Why people stay with us</Eyebrow>
          <ul className="mt-12 space-y-2 text-lg md:text-[22px]">
            {whyPoints.map((p) => (
              <li key={p} className="flex gap-3">
                <span>–</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <a href="#pricing" className="group mt-8 inline-flex items-center gap-1 text-[13px] text-neutral-600 hover:text-ink">
            Sound like you? Tell us what you’re building
            <span className="transition-transform group-hover:translate-x-1">›</span>
          </a>
        </div>
      </div>

      {clientLogos.length > 0 && (
      <div className="mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-16">
          {loop.map((src, i) => (
            <img key={i} src={src} alt="Client logo" className="h-12 w-auto opacity-90" />
          ))}
        </div>
      </div>
      )}
    </section>
  )
}
