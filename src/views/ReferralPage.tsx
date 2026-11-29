'use client'

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { CONTACT_EMAIL } from '../data/content'
import { dealTypes, referral, referralFaqs, referralTerms, type DealType } from '../data/referral'
import { AnimatedWords, ArrowRight, BrandMark, Check, Chevron, Reveal } from '../components/ui'

const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`
const pct = (r: number) => `${Math.round(r * 100)}%`

/** Eases a number toward its target so totals "count" instead of jumping. */
function useCountUp(target: number, duration = 600) {
  const [value, setValue] = useState(target)
  const from = useRef(target)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      from.current = target
      return
    }
    const start = performance.now()
    const a = from.current
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const v = a + (target - a) * eased
      setValue(v)
      from.current = v
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])
  return value
}

/* ---------------------------------------------------------------- hero */

function HeroDiagram() {
  // You → founder → MacedonLabs, and commission flowing back to you.
  const nodes = [
    { x: 60, y: 120, label: 'You', sub: 'make the intro', icon: '👋' },
    { x: 250, y: 40, label: 'A founder', sub: 'needs a website', icon: '💡' },
    {
      x: 440,
      y: 120,
      label: 'MacedonLabs',
      sub: 'designs & builds',
      icon: null,
    },
  ]
  return (
    // Side padding keeps the outer nodes' labels on screen on narrow phones.
    <div className="px-9 sm:px-6">
      <div className="relative mx-auto w-full max-w-[520px]">
        <svg viewBox="0 0 500 220" className="w-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="ref-line" x1="0" x2="1">
              <stop offset="0" stopColor="var(--color-brand)" stopOpacity="0.2" />
              <stop offset="1" stopColor="var(--color-brand)" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M95 105 C 150 50, 180 40, 215 45" fill="none" className="ref-path" stroke="url(#ref-line)" />
          <path
            d="M285 45 C 330 40, 370 60, 405 105"
            fill="none"
            className="ref-path"
            stroke="url(#ref-line)"
            style={{ animationDelay: '0.6s' }}
          />
          {/* commission returning along the bottom */}
          <path id="ref-return" d="M410 150 C 330 210, 170 210, 90 150" fill="none" className="ref-return" />
          <g className="ref-coin">
            <circle r="11" fill="var(--color-brand)" />
            <text textAnchor="middle" dy="4" fontSize="12" fontWeight="700" fill="#fff">
              $
            </text>
            <animateMotion dur="3.2s" repeatCount="indefinite" rotate="0">
              <mpath href="#ref-return" />
            </animateMotion>
          </g>
          <text x="250" y="212" textAnchor="middle" className="fill-neutral-500 max-sm:hidden" fontSize="12">
            up to 12% back to you
          </text>
        </svg>
        {nodes.map((n, i) => (
          <div
            key={n.label}
            className="ref-node absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
            style={{
              left: `${(n.x / 500) * 100}%`,
              top: `${(n.y / 220) * 100}%`,
              animationDelay: `${i * 0.25}s`,
            }}
          >
            <span className="flex size-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white text-2xl shadow-[0_12px_30px_-12px_rgb(150_56_245/0.45)] md:size-16">
              {n.icon ?? <BrandMark className="w-9" />}
            </span>
            <span className="mt-2 text-[13px] font-semibold whitespace-nowrap">{n.label}</span>
            <span className="text-[11px] whitespace-nowrap text-neutral-500">{n.sub}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- rates */

const rateCards = [
  {
    big: pct(referral.standardRate),
    title: 'Standard commission',
    body: 'On every new web design client you introduce.',
  },
  {
    big: pct(referral.presoldRate),
    title: 'Pre-sold deals',
    body: 'When they’re ready to sign at our full rate card.',
    hot: true,
  },
  {
    big: `+${pct(referral.retainerRate)}`,
    title: 'Maintenance bonus',
    body: `Optional, on the first ${referral.retainerMonths.min}–${referral.retainerMonths.max} months of an initial retainer.`,
  },
  {
    big: `${referral.windowDays}`,
    unit: 'days',
    title: 'Your intro is protected',
    body: 'Credit holds for 90 days from the day you introduce them.',
  },
]

function RateCard({ c, i }: { c: (typeof rateCards)[number]; i: number }) {
  // Subtle tilt toward the cursor.
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const reset = () => ref.current && (ref.current.style.transform = '')
  return (
    <Reveal delay={i * 80} className="h-full">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        className={`group relative h-full overflow-hidden rounded-2xl border p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out ${
          c.hot
            ? 'border-brand bg-brand-50 shadow-[0_24px_50px_-28px_rgb(150_56_245/0.6)]'
            : 'border-neutral-200 bg-white hover:border-brand-200'
        }`}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: 'radial-gradient(240px circle at var(--mx,50%) var(--my,50%), rgb(150 56 245 / 0.14), transparent 70%)',
          }}
        />
        {c.hot && (
          <span className="absolute top-4 right-4 rounded-full bg-brand px-2.5 py-0.5 text-[11px] font-medium text-snow">Best rate</span>
        )}
        <p className="relative text-[44px] leading-none font-semibold tracking-tight text-brand">
          {c.big}
          {c.unit && <span className="ml-1 text-[18px] font-medium text-neutral-500">{c.unit}</span>}
        </p>
        <h3 className="relative mt-4 text-[17px] font-semibold">{c.title}</h3>
        <p className="relative mt-1.5 text-[14px] leading-relaxed text-neutral-600">{c.body}</p>
      </div>
    </Reveal>
  )
}

/* ---------------------------------------------------------------- calculator */

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  format: (v: number) => string
}) {
  const fill = ((value - min) / (max - min)) * 100
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3 text-[14px]">
        <span className="text-neutral-600">{label}</span>
        <span className="font-mono text-[15px] font-semibold text-ink">{format(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="ref-range mt-3 w-full"
        style={{ '--fill': `${fill}%` } as React.CSSProperties}
      />
    </label>
  )
}

function Calculator() {
  const [project, setProject] = useState(6000)
  const [passThrough, setPassThrough] = useState(400)
  const [deal, setDeal] = useState<DealType>('standard')
  const [withRetainer, setWithRetainer] = useState(true)
  const [retainer, setRetainer] = useState(500)
  const [months, setMonths] = useState(referral.retainerMonths.max)

  const rate = dealTypes.find((d) => d.id === deal)!.rate
  const net = Math.max(0, project - passThrough)
  const projectCommission = net * rate
  const retainerCommission = withRetainer ? retainer * months * referral.retainerRate : 0
  const total = projectCommission + retainerCommission
  const shown = useCountUp(total)

  const parts = [
    {
      label: `${pct(rate)} of ${usd(net)} net project value`,
      value: projectCommission,
      color: 'var(--color-brand)',
    },
    ...(withRetainer
      ? [
          {
            label: `${pct(referral.retainerRate)} × ${usd(retainer)} × ${months} months retainer`,
            value: retainerCommission,
            color: 'var(--color-brand-300)',
          },
        ]
      : []),
  ]

  return (
    <div className="grid overflow-hidden rounded-3xl border border-neutral-200 bg-white md:grid-cols-[1.15fr_1fr]">
      <div className="space-y-7 p-6 md:p-9">
        <div>
          <p className="text-[14px] text-neutral-600">What kind of introduction is it?</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3" role="radiogroup" aria-label="Deal type">
            {dealTypes.map((d) => (
              <button
                key={d.id}
                role="radio"
                aria-checked={deal === d.id}
                onClick={() => setDeal(d.id)}
                className={`rounded-xl border px-3 py-3 text-left transition-all duration-300 ${
                  deal === d.id ? 'border-brand bg-brand-50 ring-1 ring-brand' : 'border-neutral-200 hover:border-brand-200'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[13px] leading-tight font-medium">{d.label}</span>
                  <span className={`font-mono text-[13px] font-semibold ${deal === d.id ? 'text-brand' : 'text-neutral-500'}`}>
                    {pct(d.rate)}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="mt-2.5 min-h-5 text-[13px] text-neutral-500">{dealTypes.find((d) => d.id === deal)!.note}</p>
        </div>

        <Slider label="Project value" value={project} min={1000} max={30000} step={250} onChange={setProject} format={usd} />
        <Slider
          label="Pass-through costs (domains, hosting, licences, taxes)"
          value={passThrough}
          min={0}
          max={3000}
          step={50}
          onChange={setPassThrough}
          format={usd}
        />

        <div className="rounded-2xl border border-neutral-200 p-4">
          <button
            onClick={() => setWithRetainer((v) => !v)}
            className="flex w-full items-center justify-between gap-3 text-left"
            aria-pressed={withRetainer}
          >
            <span>
              <span className="block text-[14px] font-medium">They also take a maintenance retainer</span>
              <span className="block text-[13px] text-neutral-500">+5% on its first 3–6 months</span>
            </span>
            <span
              className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${withRetainer ? 'bg-brand' : 'bg-neutral-300'}`}
            >
              <span
                className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-snow shadow transition-transform duration-300 ${withRetainer ? 'translate-x-5' : ''}`}
              />
            </span>
          </button>
          <div
            className={`grid transition-all duration-500 ease-out ${withRetainer ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
          >
            <div className="min-h-0 space-y-5 overflow-hidden">
              <Slider label="Monthly retainer" value={retainer} min={100} max={3000} step={50} onChange={setRetainer} format={usd} />
              <Slider
                label="Months it counts for"
                value={months}
                min={referral.retainerMonths.min}
                max={referral.retainerMonths.max}
                step={1}
                onChange={setMonths}
                format={(v) => `${v} months`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* result panel: dark by design */}
      <div className="on-dark relative flex flex-col justify-between overflow-hidden bg-ink p-6 text-snow md:p-9">
        <div aria-hidden className="ref-glow pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative">
          <p className="text-[13px] tracking-wide text-snow/60 uppercase">You’d earn</p>
          <p className="mt-2 font-mono text-[52px] leading-none font-semibold tracking-tight md:text-[64px]" aria-live="polite">
            {usd(shown)}
          </p>

          {/* stacked bar */}
          <div className="mt-6 flex h-2.5 overflow-hidden rounded-full bg-snow/10">
            {parts.map((p) => (
              <span
                key={p.label}
                className="h-full transition-[width] duration-700 ease-out"
                style={{
                  width: total ? `${(p.value / total) * 100}%` : '0%',
                  background: p.color,
                }}
              />
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-[13px]">
            {parts.map((p) => (
              <li key={p.label} className="flex items-start justify-between gap-4">
                <span className="flex items-start gap-2 text-snow/70">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full" style={{ background: p.color }} />
                  {p.label}
                </span>
                <span className="font-mono text-snow">{usd(p.value)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mt-8">
          <p className="text-[13px] text-snow/60">Paid as the client pays — never before.</p>
          <ol className="mt-3 space-y-2">
            {referral.milestones.map((m, i) => (
              <li
                key={m.label}
                className="flex items-center justify-between gap-3 rounded-xl bg-snow/5 px-4 py-3 text-[14px] ring-1 ring-snow/10"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-brand text-[12px] font-semibold">{i + 1}</span>
                  {m.label} clears
                </span>
                <span className="font-mono">{usd(projectCommission * m.share)}</span>
              </li>
            ))}
            {withRetainer && (
              <li className="flex items-center justify-between gap-3 rounded-xl bg-snow/5 px-4 py-3 text-[14px] ring-1 ring-snow/10">
                <span className="flex items-center gap-3">
                  <span className="flex size-6 items-center justify-center rounded-full bg-brand-300 text-[12px] font-semibold text-black">
                    +
                  </span>
                  Each retainer month
                </span>
                <span className="font-mono">{usd(retainer * referral.retainerRate)}</span>
              </li>
            )}
          </ol>
          <p className="mt-4 text-[12px] leading-relaxed text-snow/50">
            Example only. Milestones follow the client’s actual payment plan; commission is on net service revenue.
          </p>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- 90-day window */

function WindowChecker() {
  const [date, setDate] = useState('')
  // Default to today once mounted (the server doesn't know the visitor's date).
  useEffect(() => setDate(new Date().toISOString().slice(0, 10)), [])

  const info = useMemo(() => {
    if (!date) return null
    const intro = new Date(`${date}T00:00:00`)
    const expires = new Date(intro)
    expires.setDate(expires.getDate() + referral.windowDays)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const elapsed = Math.round((today.getTime() - intro.getTime()) / 86_400_000)
    const left = referral.windowDays - elapsed
    return {
      expires,
      elapsed: Math.max(0, elapsed),
      left,
      future: elapsed < 0,
    }
  }, [date])

  const progress = info ? Math.min(100, (info.elapsed / referral.windowDays) * 100) : 0
  const fmt = (d: Date) =>
    d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })

  return (
    <div className="rounded-3xl border border-neutral-200 bg-white p-6 md:p-9">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="text-[22px] font-semibold tracking-tight">Is my intro still protected?</h3>
          <p className="mt-1.5 text-[14px] text-neutral-600">Pick the day you introduced them — we’ll show your 90-day window.</p>
        </div>
        <label className="flex flex-col gap-1.5 text-[13px] text-neutral-500">
          Introduced on
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-[15px] text-ink outline-none focus:border-brand"
          />
        </label>
      </div>

      <div className="mt-8">
        <div className="relative h-3 overflow-hidden rounded-full bg-neutral-100">
          <span
            className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out ${info && info.left < 0 ? 'bg-neutral-400' : 'bg-brand'}`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[12px] text-neutral-500">
          <span>Day 0</span>
          <span>Day 45</span>
          <span>Day 90</span>
        </div>
        <p className="mt-5 text-[15px]" aria-live="polite">
          {!info ? (
            ' '
          ) : info.future ? (
            <>
              That’s in the future — your window will run until <strong>{fmt(info.expires)}</strong>.
            </>
          ) : info.left >= 0 ? (
            <>
              <span className="font-semibold text-brand">{info.left} days left.</span> If they sign by <strong>{fmt(info.expires)}</strong>,
              the credit is yours.
            </>
          ) : (
            <>
              This window closed on <strong>{fmt(info.expires)}</strong>. A fresh, direct intro starts a new one if they’re not already
              talking to us.
            </>
          )}
        </p>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- intro form */

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="text-[13px] text-neutral-600">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  )
}

const inputCls =
  'w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-neutral-400 focus:border-brand'

function IntroForm() {
  const [f, setF] = useState({
    you: '',
    yourEmail: '',
    them: '',
    contact: '',
    need: '',
    presold: false,
  })
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((s) => ({
      ...s,
      [k]: e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value,
    }))
  const ready = f.you.trim() && f.them.trim() && f.contact.trim()

  const buildHref = () => {
    const subject = `Referral: ${f.them || 'a new client'} (from ${f.you || 'a partner'})`
    const body = [
      `Hi MacedonLabs,`,
      ``,
      `I'd like to introduce ${f.them || '[name]'} — ${f.contact || '[email or phone]'}.`,
      ``,
      `What they need: ${f.need || '[a short description]'}`,
      `Ready to sign at your full rate card: ${f.presold ? 'Yes' : 'Not yet'}`,
      ``,
      `My details: ${f.you || '[your name]'}${f.yourEmail ? ` — ${f.yourEmail}` : ''}`,
      `Introduced on: ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    ].join('\n')
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="grid gap-8 rounded-3xl border border-neutral-200 bg-white p-6 md:grid-cols-[1fr_1.2fr] md:p-9">
      <div>
        <h3 className="text-[26px] leading-tight font-semibold tracking-tight">Make an introduction</h3>
        <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
          Fill this in and we’ll open an email to us with everything filled out. Copy them in if you like — a warm intro always lands
          better.
        </p>
        <ul className="mt-6 space-y-2.5 text-[14px] text-neutral-700">
          {['We reply within one working day', 'Your 90-day window starts today', 'We keep you posted at every milestone'].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <span className="flex size-5 items-center justify-center rounded-full bg-brand-50 text-brand">
                <Check className="size-3" />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault()
          if (ready) window.location.href = buildHref()
        }}
      >
        <Field label="Your name *">
          <input className={inputCls} value={f.you} onChange={set('you')} placeholder="Ada Okafor" autoComplete="name" />
        </Field>
        <Field label="Your email">
          <input
            className={inputCls}
            type="email"
            value={f.yourEmail}
            onChange={set('yourEmail')}
            placeholder="you@email.com"
            autoComplete="email"
          />
        </Field>
        <Field label="Who are you introducing? *">
          <input className={inputCls} value={f.them} onChange={set('them')} placeholder="Name & company" />
        </Field>
        <Field label="Their email or phone *">
          <input className={inputCls} value={f.contact} onChange={set('contact')} placeholder="How we reach them" />
        </Field>
        <div className="sm:col-span-2">
          <Field label="What do they need?">
            <textarea
              className={`${inputCls} min-h-24 resize-y`}
              value={f.need}
              onChange={set('need')}
              placeholder="A new website, a landing page, a redesign…"
            />
          </Field>
        </div>
        <label className="flex cursor-pointer items-center gap-3 text-[14px] sm:col-span-2">
          <input type="checkbox" checked={f.presold} onChange={set('presold')} className="size-4 accent-[var(--color-brand)]" />
          They’re ready to sign at the full rate card{' '}
          <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[12px] text-brand-700">12%</span>
        </label>
        <button
          type="submit"
          disabled={!ready}
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-[15px] font-medium text-snow transition-all hover:bg-brand-600 hover:shadow-[0_10px_30px_-10px_rgb(150_56_245/0.7)] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none sm:col-span-2"
        >
          Send the introduction
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </div>
  )
}

/* ---------------------------------------------------------------- terms & faq */

function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-neutral-200 border-y border-neutral-200">
      {items.map((it, i) => {
        const isOpen = open === i
        return (
          <div key={it.title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-[16px] font-medium transition-colors hover:text-brand"
            >
              {it.title}
              <span
                className={`flex size-7 shrink-0 items-center justify-center rounded-full bg-neutral-100 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-50 text-brand' : ''}`}
              >
                <Chevron className="size-4" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <p className="min-h-0 overflow-hidden pr-10 text-[15px] leading-relaxed text-neutral-600">
                <span className="block pb-5">{it.body}</span>
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

const steps = [
  {
    title: 'Introduce',
    body: 'Send us their details, or copy us into an email. Your 90-day window starts.',
  },
  {
    title: 'We talk',
    body: 'We get to know their idea and send a clear proposal. You stay in the loop.',
  },
  {
    title: 'They sign',
    body: 'Your rate is locked in — 10%, or 12% if they came pre-sold at full rate.',
  },
  {
    title: 'You get paid',
    body: 'Your share goes out as each of their payments clears.',
  },
]

export default function ReferralPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_55%_at_50%_0%,rgb(150_56_245/0.14),transparent_70%)]"
        />
        <div className="relative container-page grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="word-up mb-5 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/70 py-1.5 pr-4 pl-2 text-[13px] text-neutral-600 backdrop-blur">
              <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-medium text-snow">New</span>
              Referral partner programme
            </p>
            <h1 className="heading-xl">
              <AnimatedWords text="Know a founder?" />
              <br />
              <span className="text-brand">
                <AnimatedWords text="Earn up to 12%." start={260} />
              </span>
            </h1>
            <p
              className="word-up mt-7 max-w-[520px] text-[16px] leading-relaxed text-neutral-600 md:text-[17px]"
              style={{ animationDelay: '500ms' }}
            >
              Introduce someone who needs a website and earn a commission on their first project — plus a bonus if they stay on for
              maintenance. Fair, transparent, and paid as they pay.
            </p>
            <div className="word-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: '600ms' }}>
              <a
                href="#introduce"
                className="group inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3.5 text-[15px] font-medium text-snow shadow-[0_10px_30px_-10px_rgb(150_56_245/0.7)] transition-colors hover:bg-brand-600"
              >
                Make an introduction
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#calculator"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-6 py-3.5 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand"
              >
                Work out what you’d earn
              </a>
            </div>
          </div>
          <div className="word-up" style={{ animationDelay: '300ms' }}>
            <HeroDiagram />
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {rateCards.map((c, i) => (
            <RateCard key={c.title} c={c} i={i} />
          ))}
        </div>
      </section>

      <section id="calculator" className="scroll-mt-28 bg-muted py-20 md:py-28">
        <div className="container-page">
          <Reveal className="mb-10 max-w-[640px]">
            <p className="text-[15px] text-neutral-500">Commission calculator</p>
            <h2 className="heading-lg mt-3">See what an intro is worth</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
              Drag the sliders. Commission is worked out on net service revenue — what’s left after pass-through costs.
            </p>
          </Reveal>
          <Reveal>
            <Calculator />
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-page">
          <Reveal className="mb-12 max-w-[640px]">
            <p className="text-[15px] text-neutral-500">How it works</p>
            <h2 className="heading-lg mt-3">Four steps, zero chasing</h2>
          </Reveal>
          <ol className="relative grid gap-6 md:grid-cols-4">
            <span
              aria-hidden
              className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-brand-200 via-brand to-brand-200 md:block"
            />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="relative">
                <span className="relative z-10 flex size-12 items-center justify-center rounded-2xl border border-brand-200 bg-white font-mono text-[17px] font-semibold text-brand shadow-[0_10px_24px_-12px_rgb(150_56_245/0.5)]">
                  {i + 1}
                </span>
                <h3 className="mt-5 text-[19px] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-neutral-600">{s.body}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14">
            <WindowChecker />
          </Reveal>
        </div>
      </section>

      <section id="introduce" className="scroll-mt-28 pb-20 md:pb-28">
        <Reveal className="container-page">
          <IntroForm />
        </Reveal>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-[15px] text-neutral-500">The fine print, in plain English</p>
            <h2 className="mt-3 text-[32px] leading-tight font-semibold tracking-tight md:text-[40px]">Programme terms</h2>
            <div className="mt-8">
              <Accordion items={referralTerms} />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-[15px] text-neutral-500">Questions</p>
            <h2 className="mt-3 text-[32px] leading-tight font-semibold tracking-tight md:text-[40px]">Good to know</h2>
            <div className="mt-8">
              <Accordion items={referralFaqs.map((f) => ({ title: f.q, body: f.a }))} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
