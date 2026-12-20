'use client'

import { useRef, useState, type MouseEvent } from 'react'
import Link from 'next/link'
import Cta from '../components/Cta'
import ProjectVisual from '../components/ProjectVisual'
import { BrowserShot } from '../components/Shipped'
import { AnimatedWords, ArrowRight, Eyebrow, Reveal } from '../components/ui'
import { assets, DRIBBBLE_URL, mailto, projects, type Project, type ProjectVisualKind } from '../data/content'
import { caseStudies, type CaseStudy } from '../data/caseStudies'

const categoryOf: Record<ProjectVisualKind, string> = {
  dashboard: 'Product',
  mobile: 'Mobile',
  website: 'Web',
  brand: 'Branding',
  commerce: 'eCommerce',
}
const filters = ['All', ...Object.values(categoryOf)]

function DribbbleIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className} aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M8.6 2.8c4 5.4 5.8 11 6.6 18.4M19 5.4c-3.5 3.8-8.8 5.4-16.8 5.2M21.8 12.8c-6-1.6-11.4.4-15.8 6.6" />
    </svg>
  )
}

function ExternalArrow({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Long card at the top of the page pointing to Dribbble. */
function DribbbleBanner() {
  return (
    <a
      href={DRIBBBLE_URL}
      target="_blank"
      rel="noreferrer"
      className="group relative isolate flex flex-col gap-8 overflow-hidden rounded-3xl bg-ink p-7 text-snow transition-transform duration-500 hover:-translate-y-1 md:flex-row md:items-center md:justify-between md:p-10"
    >
      {/* drifting colour blobs */}
      <span aria-hidden className="blob absolute -top-24 -left-16 -z-10 size-72 rounded-full bg-brand/50 blur-3xl" />
      <span aria-hidden className="blob absolute -right-10 -bottom-28 -z-10 size-80 rounded-full bg-[#ea4c89]/40 blur-3xl" style={{ animationDelay: '-5s' }} />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:32px_32px]"
      />

      <div className="flex items-center gap-5">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-[#ea4c89] shadow-[0_10px_30px_-8px_rgba(234,76,137,0.8)] md:size-16">
          <DribbbleIcon className="size-8 transition-transform duration-[1.2s] ease-out group-hover:rotate-[360deg] md:size-9" />
        </span>
        <div>
          <p className="text-[13px] text-snow/60">Sketches, experiments and finished work</p>
          <h2 className="mt-1 text-[26px] leading-tight font-semibold tracking-tight md:text-[34px]">
            View more projects on Dribbble
          </h2>
        </div>
      </div>

      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-colors duration-300 group-hover:bg-brand group-hover:text-snow md:self-auto">
        View on Dribbble
        <ExternalArrow className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}

/** Project card with a subtle 3D tilt that follows the pointer. */
function ProjectCard({ project, featured, index }: { project: Project; featured?: boolean; index: number }) {
  const visualRef = useRef<HTMLDivElement>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = visualRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`)
  }
  const onLeave = () => {
    visualRef.current?.style.setProperty('--rx', '0deg')
    visualRef.current?.style.setProperty('--ry', '0deg')
  }

  return (
    <Reveal
      as="article"
      delay={featured ? 0 : (index % 2) * 120}
      className={`group ${featured ? 'grid items-center gap-8 md:col-span-2 md:grid-cols-[1.35fr_1fr] md:gap-12' : 'flex flex-col gap-6'}`}
    >
      <div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative overflow-hidden rounded-3xl [perspective:1200px]"
        style={{ background: project.tint }}
      >
        {/* soft accent glow that brightens on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(70% 60% at 70% 20%, ${project.accent}33, transparent 70%)` }}
        />
        <div
          ref={visualRef}
          className={`relative flex items-center justify-center transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] ${
            featured ? 'aspect-[16/11] md:aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
          <div className="flex w-full items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
            <ProjectVisual project={project} />
          </div>
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium backdrop-blur">
          {categoryOf[project.visual]}
        </span>
      </div>

      <div>
        <div className="flex items-center gap-3 text-[13px] text-neutral-500">
          <span className="flex items-center gap-2 font-medium text-ink">
            <span className="size-2 rounded-full" style={{ background: project.accent }} />
            {project.name}
          </span>
          <span className="h-3 w-px bg-neutral-300" />
          {project.year}
        </div>
        <h3
          className={`mt-3 font-semibold tracking-tight text-balance transition-colors group-hover:text-brand ${
            featured ? 'text-[28px] leading-[1.1] md:text-[40px]' : 'text-[22px] leading-tight md:text-[26px]'
          }`}
        >
          {project.title}
        </h3>
        <p className={`mt-3 leading-relaxed text-neutral-600 ${featured ? 'text-[16px] md:text-[17px]' : 'text-[15px]'}`}>
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-neutral-200 px-3 py-1 text-[12px] text-neutral-700">
              {t}
            </li>
          ))}
        </ul>
        <a
          href={mailto(`A project like ${project.name}`)}
          className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-ink transition-colors hover:text-brand"
        >
          Have something similar in mind?
          <span className="flex size-7 items-center justify-center rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-brand group-hover:text-snow">
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:-rotate-45" />
          </span>
        </a>
      </div>
    </Reveal>
  )
}

/** Full-width row for a real project, opening its case study. */
function CaseStudyCard({ study: s }: { study: CaseStudy }) {
  return (
    <Reveal as="article" className="group relative grid items-center gap-8 md:col-span-2 md:grid-cols-[1.35fr_1fr] md:gap-12">
      <div className="relative overflow-hidden rounded-3xl px-5 pt-16 pb-5 sm:px-10 sm:pb-10" style={{ background: s.tint }}>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(70% 60% at 70% 20%, ${s.accent}33, transparent 70%)` }}
        />
        <div className="relative transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          <BrowserShot src={s.cover.src} alt={s.cover.alt} dark={s.dark} />
        </div>
        <span className="absolute top-4 left-4 rounded-full bg-white/80 px-3 py-1 text-[12px] font-medium backdrop-blur">{s.category}</span>
      </div>

      <div>
        <div className="flex items-center gap-3 text-[13px] text-neutral-500">
          <span className="flex items-center gap-2 font-medium text-ink">
            <span className="size-2 rounded-full" style={{ background: s.accent }} />
            {s.name}
          </span>
          <span className="h-3 w-px bg-neutral-300" />
          {s.year}
        </div>
        <h3 className="mt-3 text-[28px] leading-[1.1] font-semibold tracking-tight text-balance transition-colors group-hover:text-brand md:text-[36px]">{s.title}</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-neutral-600 md:text-[17px]">{s.summary}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {s.tags.map((t) => (
            <li key={t} className="rounded-full border border-neutral-200 px-3 py-1 text-[12px] text-neutral-700">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[14px] font-medium">
          {/* Stretched link: the whole row opens the case study */}
          <Link href={`/work/${s.slug}`} aria-label={`Read the ${s.name} case study`} className="inline-flex items-center gap-2 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-brand">
            Read the case study
            <span className="flex size-7 items-center justify-center rounded-full bg-neutral-100 transition-all duration-300 group-hover:bg-brand group-hover:text-snow">
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:-rotate-45" />
            </span>
          </Link>
          <a
            href={s.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Visit the ${s.name} live site`}
            className="relative z-10 inline-flex items-center gap-1.5 text-neutral-600 transition-colors hover:text-brand"
          >
            Live site
            <ExternalArrow className="size-3.5" />
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function WorkPage() {
  const [filter, setFilter] = useState('All')
  const list = filter === 'All' ? projects : projects.filter((p) => categoryOf[p.visual] === filter)
  const studies = filter === 'All' ? caseStudies : caseStudies.filter((s) => s.category === filter)

  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-10 md:pt-20 md:pb-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(60%_55%_at_50%_0%,rgb(150_56_245/0.10),transparent_70%)]"
        />
        <div className="relative container-page">
          <Eyebrow className="word-up mb-5">Our Work</Eyebrow>
          <h1 className="heading-xl max-w-[900px]">
            <AnimatedWords text="Ideas we’ve" />
            <img
              src={assets.molecule}
              alt=""
              className="word-up mr-[0.22em] inline-block h-[0.8em] align-middle"
              style={{ animationDelay: '160ms' }}
            />
            <AnimatedWords text="helped bring to life." start={220} />
          </h1>
          <p className="word-up mt-6 max-w-[520px] text-[16px] leading-relaxed text-neutral-600" style={{ animationDelay: '500ms' }}>
            Every project here started as someone’s idea — sometimes a detailed brief, sometimes a sketch on a napkin. Here’s
            what we made together.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page">
          <Reveal>
            <DribbbleBanner />
          </Reveal>

          <div className="mt-16 flex flex-col gap-6 md:mt-24 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <h2 className="heading-lg">A few we’re proud of</h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0" role="tablist" aria-label="Filter projects">
                {filters.map((f) => (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={filter === f}
                    onClick={() => setFilter(f)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[14px] transition-all duration-300 ${
                      filter === f
                        ? 'border-ink bg-ink text-snow'
                        : 'border-neutral-200 text-neutral-700 hover:border-brand hover:text-brand'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <div key={filter} className="mt-10 grid gap-x-6 gap-y-16 md:mt-12 md:grid-cols-2 md:gap-y-20">
            {studies.map((s) => (
              <CaseStudyCard key={s.slug} study={s} />
            ))}
            {list.map((p, i) => (
              // An odd count gets one full-width card, so the two-column grid never ends on a gap.
              <ProjectCard key={p.slug} project={p} index={i} featured={i === 0 && list.length % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <div id="contact" className="scroll-mt-28">
        <Cta />
      </div>
    </>
  )
}
