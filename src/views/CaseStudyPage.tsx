import Link from 'next/link'
import Cta from '../components/Cta'
import { BrowserShot, ExternalIcon } from '../components/Shipped'
import { ArrowLeft, ArrowRight, Check, Reveal } from '../components/ui'
import { mailto } from '../data/content'
import { caseStudies, type CaseStudy } from '../data/caseStudies'

const label = 'text-[13px] font-semibold tracking-wider text-brand uppercase'
const heading = 'text-[32px] leading-tight font-semibold tracking-tight text-balance md:text-[40px]'

export default function CaseStudyPage({ study: s }: { study: CaseStudy }) {
  const next = caseStudies[(caseStudies.indexOf(s) + 1) % caseStudies.length]

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-10 md:pt-14">
        <span aria-hidden className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full opacity-20 blur-3xl" style={{ background: s.accent }} />
        <div className="relative container-page">
          <Link href="/work" className="word-up group inline-flex items-center gap-2 text-[14px] text-neutral-500 transition-colors hover:text-brand">
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            All our work
          </Link>
          <p className="word-up mt-8 flex items-center gap-3 text-[16px] font-medium" style={{ animationDelay: '80ms' }}>
            <span className="size-3 rounded-full" style={{ background: s.accent }} />
            {s.name}
            <span className="font-normal text-neutral-500">Case study, {s.year}</span>
          </p>
          <h1 className="word-up mt-4 max-w-[980px] text-[clamp(2.25rem,5.6vw,4.5rem)] leading-[1.02] font-semibold tracking-tight text-balance" style={{ animationDelay: '140ms' }}>
            {s.title}
          </h1>
          <div className="word-up mt-7 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" style={{ animationDelay: '220ms' }}>
            <div className="max-w-[660px]">
              <p className="text-[17px] leading-relaxed text-neutral-600 md:text-[19px]">{s.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full border border-neutral-200 px-3 py-1 text-[12px] text-neutral-700">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-ink px-6 py-3.5 text-[15px] font-medium text-snow transition-colors hover:bg-brand lg:self-auto dark:bg-brand dark:hover:bg-brand-600"
            >
              Visit live site
              <ExternalIcon className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="word-up mt-12 rounded-3xl p-4 sm:p-8 md:p-12" style={{ background: s.tint, animationDelay: '320ms' }}>
            <BrowserShot src={s.cover.src} alt={s.cover.alt} dark={s.dark} />
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className={label}>The challenge</h2>
          <p className="mt-4 text-[24px] leading-snug font-medium tracking-tight text-balance md:text-[32px]">{s.challenge}</p>
          <p className="mt-6 text-[17px] leading-relaxed text-neutral-600">{s.context}</p>
        </Reveal>
        <Reveal delay={120}>
          <dl className="divide-y divide-neutral-200 rounded-2xl border border-neutral-200">
            {s.facts.map((f) => (
              <div key={f.label} className="flex justify-between gap-6 p-5">
                <dt className="shrink-0 text-[14px] text-neutral-500">{f.label}</dt>
                <dd className="text-right text-[14px] font-medium text-balance">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Goals and process */}
      <section className="bg-muted py-20 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className={heading}>What we set out to do</h2>
            <ul className="mt-8 space-y-4">
              {s.goals.map((g) => (
                <li key={g} className="flex gap-3.5 text-[17px] leading-relaxed">
                  <Check className="mt-1.5 size-4 shrink-0 text-brand" />
                  {g}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <h2 className={heading}>How we approached it</h2>
            <ol className="mt-8 space-y-7">
              {s.process.map((p, i) => (
                <li key={p.title} className="flex gap-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-[14px] font-semibold text-snow dark:bg-brand">{i + 1}</span>
                  <div>
                    <h3 className="pt-1 text-[19px] font-semibold tracking-tight">{p.title}</h3>
                    <p className="mt-1.5 text-[16px] leading-relaxed text-neutral-600">{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Key decisions */}
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <h2 className={heading}>The decisions that shaped it</h2>
        </Reveal>
        <div className="mt-12 space-y-16 md:mt-16 md:space-y-24">
          {s.decisions.map((d, i) => (
            <Reveal as="article" key={d.title} className={`grid items-center gap-7 lg:gap-14 ${i % 2 ? 'lg:grid-cols-[1fr_1.5fr]' : 'lg:grid-cols-[1.5fr_1fr]'}`}>
              <div className={`rounded-3xl p-4 sm:p-7 ${i % 2 ? 'lg:order-2' : ''}`} style={{ background: s.tint }}>
                <BrowserShot src={d.shot.src} alt={d.shot.alt} dark={s.dark} />
              </div>
              <div>
                <h3 className="text-[25px] leading-tight font-semibold tracking-tight text-balance md:text-[30px]">{d.title}</h3>
                <p className="mt-4 text-[16px] leading-relaxed text-neutral-600 md:text-[17px]">{d.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Identity, next to the phone view */}
      <section className="container-page">
        <div className="grid items-center gap-12 overflow-hidden rounded-3xl p-7 sm:p-10 md:p-14 lg:grid-cols-[1fr_auto] lg:gap-20" style={{ background: s.tint }}>
          <Reveal className={s.dark ? 'text-snow' : 'text-[#0a0a0a]'}>
            <h2 className={heading}>The look and feel</h2>
            <p className="mt-4 max-w-[560px] text-[17px] leading-relaxed opacity-75">{s.identity.text}</p>
            <ul className="mt-9 grid max-w-[560px] grid-cols-2 gap-3 sm:grid-cols-4">
              {s.identity.palette.map((c) => (
                <li key={c.hex}>
                  <span className="block h-20 rounded-xl ring-1 ring-current/15" style={{ background: c.hex }} />
                  <span className="mt-2.5 block text-[14px] font-medium">{c.name}</span>
                  <span className="block text-[13px] uppercase opacity-70">{c.hex}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-9 max-w-[560px] divide-y divide-current/15 border-y border-current/15">
              {s.identity.type.map((t) => (
                <div key={t.name} className="flex justify-between gap-6 py-3.5 text-[15px]">
                  <dt className="font-medium">{t.name}</dt>
                  <dd className="text-right opacity-70">{t.use}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <div className={`mx-auto w-full max-w-[290px] rounded-[38px] bg-[#0a0a0a] p-2 shadow-[0_30px_60px_-25px_rgba(10,10,10,0.5)] ${s.dark ? 'ring-1 ring-snow/20' : ''}`}>
              <img src={s.mobile.src} alt={s.mobile.alt} width={780} height={1688} loading="lazy" className="block h-auto w-full rounded-[30px]" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engineering */}
      <section className="container-page py-20 md:py-28">
        <Reveal>
          <h2 className={heading}>How it’s built</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {s.engineering.map((e, i) => (
            <Reveal key={e.title} delay={(i % 2) * 100}>
              <div className="border-t border-neutral-200 pt-6">
                <h3 className="text-[19px] font-semibold">{e.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-neutral-600">{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Outcome */}
      <section className="bg-muted py-20 md:py-24">
        <div className="container-page">
          <Reveal className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <h2 className={heading}>Where it landed</h2>
            <div className="space-y-4 text-[17px] leading-relaxed">
              <p>{s.outcome.text}</p>
              <p className="text-neutral-600">{s.outcome.next}</p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <dl className="mt-12 grid gap-8 sm:grid-cols-3">
              {s.outcome.stats.map((x) => (
                <div key={x.label} className="flex flex-col-reverse justify-end border-t border-neutral-300 pt-5">
                  <dt className="mt-2 max-w-[240px] text-[15px] text-neutral-600">{x.label}</dt>
                  <dd className="text-[56px] leading-none font-semibold tracking-tight md:text-[72px]">{x.value}</dd>
                </div>
              ))}
            </dl>
            <a href={mailto(`A project like ${s.name}`)} className="group mt-12 inline-flex items-center gap-2 text-[15px] font-medium transition-colors hover:text-brand">
              Have something similar in mind?
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Next case study */}
      <section className="container-page py-16 md:py-20">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 rounded-3xl border border-neutral-200 p-7 transition-colors hover:border-brand md:p-10">
          <div>
            <p className="text-[13px] text-neutral-500">Next case study</p>
            <p className="mt-1 flex items-center gap-3 text-[32px] font-semibold tracking-tight md:text-[44px]">
              <span className="size-3 rounded-full" style={{ background: next.accent }} />
              {next.name}
            </p>
          </div>
          <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink text-snow transition-all duration-300 group-hover:bg-brand group-hover:-rotate-45">
            <ArrowRight className="size-5" />
          </span>
        </Link>
      </section>

      <Cta />
    </>
  )
}
