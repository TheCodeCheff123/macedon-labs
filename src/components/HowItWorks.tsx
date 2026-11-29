'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { assets } from '../data/content'
import { Button, Eyebrow, WordHeading } from './ui'

function StepCard({ title, body, children }: { title: string; body: string; children: ReactNode }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_20px_40px_-20px_rgb(150_56_245/0.35)]">
      <h3 className="text-[19px] font-medium">{title}</h3>
      <p className="mt-3 max-w-[290px] text-[15px] leading-snug text-neutral-600">{body}</p>
      <div className="mt-10 flex flex-1 items-end">{children}</div>
    </div>
  )
}

/**
 * Steps through 0..steps-1 on a timer while the element is on screen.
 * With reduced motion it stays on the final step.
 */
function useLoop(steps: number, stepMs: number) {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [inView, setInView] = useState(false)
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduced) {
      setStep(steps - 1)
      return
    }
    if (!inView) return
    const id = setInterval(() => setStep((s) => (s + 1) % steps), stepMs)
    return () => clearInterval(id)
  }, [inView, steps, stepMs, reduced])

  return [ref, step] as const
}

/** Step 1: a highlight walks across the week, lands on Wednesday, and the call gets booked. */
function CalendarMock() {
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  const dates = [9, 10, 11, 12, 13, 14, 15]
  // 0-2: browsing, 3: picked Wed 12, 4-6: booked
  const [ref, step] = useLoop(8, 750)
  const picked = Math.min(step + 1, 3)
  const booked = step >= 4

  return (
    <div ref={ref} className="w-full rounded-xl border-t-4 border-brand-300 bg-neutral-100 p-3 text-[10px]">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-neutral-400">December {dates[picked]}</p>
          <p className="text-[12px] font-medium">Book your slot</p>
        </div>
        <img src={assets.profile} alt="" className={`size-6 rounded-full transition-transform duration-500 ${booked ? 'scale-110' : ''}`} />
      </div>
      <div className="relative mt-3 grid grid-cols-7 gap-y-1 text-center">
        {days.map((d, i) => (
          <span key={i} className="font-medium">
            {d}
          </span>
        ))}
        {/* sliding selection pill */}
        <span
          aria-hidden
          className="absolute bottom-0 left-0 flex h-5 w-[calc(100%/7)] justify-center transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ transform: `translateX(${picked * 100}%)` }}
        >
          <span className={`size-5 rounded-full bg-brand transition-shadow duration-300 ${step === 3 ? 'shadow-[0_0_0_4px_rgb(150_56_245/0.25)]' : ''}`} />
        </span>
        {dates.map((n, i) => (
          <span
            key={n}
            className={`relative mx-auto flex size-5 items-center justify-center rounded-full transition-colors duration-300 ${
              i === picked ? 'text-snow' : ''
            }`}
          >
            {n}
          </span>
        ))}
      </div>
      <div
        className={`mt-3 flex items-center gap-2 rounded-lg bg-white p-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          booked ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-40'
        }`}
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-brand text-snow">⚡</span>
        <div className="flex-1">
          <p className="font-medium">Discovery call</p>
          <p className="text-neutral-400">Wed 12 · 11:00 AM · Meet</p>
        </div>
        <span
          className={`rounded-full bg-[#dcfce7] px-1.5 py-0.5 font-medium text-[#15803d] transition-all duration-300 ${
            booked ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          Booked ✓
        </span>
      </div>
    </div>
  )
}

/** Step 2: the selection moves between plans, like someone weighing their options. */
function PlanMock() {
  const rows = [
    { name: 'Startup MVP', sub: '1 dedicated designer', price: '$2,999/mo' },
    { name: 'Product Partner', sub: '2 dedicated designers', price: '$4,450/mo' },
  ]
  const [ref, step] = useLoop(4, 1400)
  const selected = step < 2 ? 0 : 1
  const confirming = step === 3

  return (
    <div ref={ref} className="w-full rounded-xl border-b-4 border-brand/60 bg-white p-3 text-[10px] shadow-[0_0_0_1px_#e5e5e5]">
      <p className="text-[11px] font-medium">Choose a plan</p>
      <div className="mt-2 space-y-2">
        {rows.map((r, i) => {
          const on = i === selected
          return (
            <div
              key={r.name}
              className={`flex items-center gap-2 rounded-lg border p-2 transition-all duration-500 ${
                on ? 'border-brand bg-brand-50 shadow-[0_6px_16px_-8px_rgb(150_56_245/0.5)]' : 'border-neutral-200 bg-white'
              }`}
            >
              <span className={`flex size-3 items-center justify-center rounded-full border transition-colors duration-300 ${on ? 'border-brand' : 'border-neutral-300'}`}>
                <span className={`size-1.5 rounded-full bg-brand transition-transform duration-300 ${on ? 'scale-100' : 'scale-0'}`} />
              </span>
              <div className="flex-1">
                <p className="font-medium">{r.name}</p>
                <p className="text-neutral-400">{r.sub}</p>
              </div>
              <span className={`font-medium transition-colors duration-300 ${on ? 'text-brand-700' : ''}`}>{r.price}</span>
            </div>
          )
        })}
      </div>
      <div
        className={`mt-2 rounded-md py-1.5 text-center font-medium text-snow transition-all duration-300 ${
          confirming ? 'scale-[0.97] bg-brand-600' : 'bg-brand'
        }`}
      >
        {confirming ? 'Great choice ✓' : 'Continue'}
      </div>
    </div>
  )
}

/** Step 3: progress fills up and tasks get ticked off one by one. */
function TaskMock() {
  const tasks = ['Logo design', 'Colour palette', 'Type scale']
  const [ref, step] = useLoop(6, 1100)
  const done = Math.min(step, tasks.length) // tasks completed
  const web = [20, 45, 65, 80, 80, 80][step]
  const brandPct = Math.round((done / tasks.length) * 100)

  return (
    <div ref={ref} className="w-full rounded-xl border-t-4 border-brand bg-white p-3 text-[10px] shadow-[0_0_0_1px_#e5e5e5]">
      <div className="flex items-center justify-between">
        <p className="text-[11px] font-medium">Priority tasks</p>
        <span className="rounded bg-neutral-100 px-1.5">•••</span>
      </div>
      <div className="mt-3 space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-7 text-neutral-500 tabular-nums">{web}%</span>
          <span className="rounded bg-brand px-1.5 py-0.5 text-snow">Website UI</span>
          <span className="h-1 flex-1 overflow-hidden rounded bg-neutral-200">
            <span className="block h-1 rounded bg-brand transition-[width] duration-700 ease-out" style={{ width: `${web}%` }} />
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-7 text-neutral-500 tabular-nums">{brandPct}%</span>
          <span className="rounded bg-brand-300 px-1.5 py-0.5 text-snow">Branding</span>
          <span className="h-1 flex-1 overflow-hidden rounded bg-neutral-200">
            <span className="block h-1 rounded bg-current text-ink transition-[width] duration-700 ease-out" style={{ width: `${Math.max(brandPct, 5)}%` }} />
          </span>
        </div>
        <ul className="space-y-1.5 pt-0.5">
          {tasks.map((t, i) => {
            const isDone = i < done
            const isActive = i === done
            return (
              <li key={t} className="flex items-center gap-2 pl-1">
                <span
                  className={`flex size-3.5 items-center justify-center rounded-full border text-[8px] transition-all duration-300 ${
                    isDone ? 'border-[#16a34a] bg-[#16a34a] text-snow' : isActive ? 'border-brand' : 'border-neutral-300'
                  }`}
                >
                  {isDone ? '✓' : ''}
                </span>
                <span className={`transition-colors duration-300 ${isDone ? 'text-neutral-400 line-through' : isActive ? 'font-medium' : 'text-neutral-400'}`}>
                  Task {i + 1} – {t}
                </span>
                {isActive && <span className="ml-auto animate-pulse rounded bg-brand-50 px-1 text-brand-700">in progress</span>}
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  return (
    <section className="bg-neutral-50 py-20 md:py-28">
      <div className="container-page">
        <Eyebrow className="mb-5">Working together</Eyebrow>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <WordHeading
            className="heading-lg max-w-[600px]"
            parts={['How', { img: assets.glare, className: 'h-[0.85em]' }, 'it', 'works']}
          />
          <Button href="#pricing" className="self-start md:self-auto">
            Start with a chat
          </Button>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <StepCard title="We listen first" body="A relaxed call about you, your product and where it’s headed. No pitch — we mostly ask questions.">
            <CalendarMock />
          </StepCard>
          <StepCard title="Pick what fits" body="Choose the plan that suits where you are today. You can change it as you grow.">
            <PlanMock />
          </StepCard>
          <StepCard title="We build it together" body="Share requests whenever they come up. We design, build and ship in short sprints — you see progress every week, in the open.">
            <TaskMock />
          </StepCard>
        </div>
      </div>
    </section>
  )
}
