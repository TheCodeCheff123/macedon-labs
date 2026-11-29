'use client'

import { useState } from 'react'
import { assets, brandPlans, fixedPlans, mailto, retainerPlans, type FeatureGroup, type Plan } from '../data/content'
import { Button, Check, Eyebrow, Reveal } from './ui'

export type PlanModel = 'retainer' | 'fixed' | 'brand'
export const plansFor = (m: PlanModel) => ({ retainer: retainerPlans, fixed: fixedPlans, brand: brandPlans })[m]

function FeatureList({ group, highlighted }: { group: FeatureGroup; highlighted?: boolean }) {
  return (
    <div>
      <p className="text-[12px] font-semibold tracking-wide text-ink">{group.title}</p>
      <ul className="mt-2.5 space-y-2">
        {group.items.map((f) => (
          <li key={f} className="flex items-start gap-2 text-[13px] leading-snug text-neutral-700">
            <Check className={`mt-0.5 size-3.5 shrink-0 ${highlighted ? 'text-brand' : 'text-neutral-500'}`} /> {f}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function PlanCard({ plan, detailed = false }: { plan: Plan; detailed?: boolean }) {
  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border bg-white p-6 pt-8 transition-all duration-300 ${
        plan.highlighted
          ? 'border-brand shadow-[0_30px_60px_-30px_rgb(150_56_245/0.45)] ring-1 ring-brand md:-translate-y-2'
          : 'border-neutral-200 hover:border-brand-200 hover:shadow-xl'
      }`}
    >
      <span
        className={`absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-[13px] whitespace-nowrap ${
          plan.highlighted ? 'bg-brand text-snow' : 'bg-neutral-200 text-neutral-700'
        }`}
      >
        {plan.tag}
      </span>

      <h3 className="text-[34px] leading-[1.1] font-normal tracking-tight">{plan.name}</h3>
      <p className="mt-4 flex items-baseline gap-1">
        <span className="self-start text-sm">$</span>
        <span className="text-[26px] italic">{plan.price}</span>
        <span className="text-sm">{plan.period}</span>
      </p>
      {plan.local && (
        <p className="mt-1 text-[13px] text-neutral-500">
          ≈ <span className="font-medium text-ink">{plan.local}</span> {plan.period}
        </p>
      )}
      <p
        className={`mt-2 self-start rounded px-2 py-1 text-[11px] ${plan.highlighted ? 'bg-brand-50 text-brand-700' : 'bg-neutral-100'}`}
      >
        {plan.offer}
      </p>

      <a
        href={mailto(`${plan.name} — ${plan.primary}`)}
        className="mt-5 rounded-lg border border-neutral-200 py-3.5 text-center text-[15px] transition-colors hover:border-brand hover:text-brand"
      >
        {plan.primary}
      </a>
      <a
        href={mailto(`${plan.name} — ${plan.secondary}`)}
        className={`mt-2 rounded-lg py-3.5 text-center text-[15px] text-snow transition-colors ${
          plan.highlighted ? 'bg-brand hover:bg-brand-600' : 'on-dark bg-neutral-800 hover:bg-ink'
        }`}
      >
        {plan.secondary}
      </a>

      <p className="mt-5 border-b border-neutral-200 pb-6 text-[14px] leading-snug">{plan.description}</p>

      <p className="mt-6 text-[14px]">What’s included:</p>
      <div className={`mt-4 ${detailed ? 'space-y-6' : ''}`}>
        {(detailed ? plan.groups : [plan.summary]).map((g) => (
          <FeatureList key={g.title} group={g} highlighted={plan.highlighted} />
        ))}
      </div>
    </div>
  )
}

/** Segmented control with a sliding indicator. */
export function PlanTabs({ value, onChange }: { value: PlanModel; onChange: (m: PlanModel) => void }) {
  const tabs: [PlanModel, string][] = [
    ['retainer', 'Monthly Retainer'],
    ['fixed', 'Fixed Project'],
    ['brand', 'Brand & Content'],
  ]
  const index = tabs.findIndex(([key]) => key === value)
  return (
    <div className="relative inline-grid grid-cols-3 rounded-xl border border-neutral-200 bg-white p-1.5" role="tablist">
      <span
        aria-hidden
        className="absolute inset-y-1.5 left-1.5 w-[calc((100%-0.75rem)/3)] rounded-lg bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {tabs.map(([key, label]) => (
        <button
          key={key}
          role="tab"
          aria-selected={value === key}
          onClick={() => onChange(key)}
          className={`relative z-10 rounded-lg px-2.5 py-2.5 text-[12.5px] leading-tight transition-colors duration-300 sm:px-5 sm:text-[14px] ${
            value === key ? 'text-snow' : 'text-ink hover:text-brand'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}

/** Three plan cards; re-animates in when the model changes. */
export function PlanGrid({ model, detailed }: { model: PlanModel; detailed?: boolean }) {
  return (
    <div key={model} className="mt-14 grid items-start gap-8 text-left md:grid-cols-3 md:gap-4">
      {plansFor(model).map((p, i) => (
        <div key={p.name} className="tab-swap h-full" style={{ animationDelay: `${i * 80}ms` }}>
          <PlanCard plan={p} detailed={detailed} />
        </div>
      ))}
    </div>
  )
}

/** Home page pricing section (summary cards). */
export default function Pricing() {
  const [model, setModel] = useState<PlanModel>('retainer')

  return (
    <section id="pricing" className="scroll-mt-28 bg-white py-20 md:py-28">
      <Reveal className="container-page flex flex-col items-center text-center">
        <Eyebrow>Pricing</Eyebrow>
        <h2 className="heading-lg mt-4 grid grid-cols-[auto_auto_auto] items-center gap-x-3">
          <span className="text-right">
            Simple
            <br />
            plans
          </span>
          <img src={assets.loader} alt="" className="h-[0.75em] animate-spin-slow" />
          <span className="text-left">
            Serious
            <br />
            output
          </span>
        </h2>
        <p className="mt-6 text-[15px] text-neutral-600 md:text-base">
          Clear prices, no surprises. If none of these fit your idea,{' '}
          <a href={mailto('A project that doesn’t fit your plans')} className="text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand">
            tell us
          </a>{' '}
          — we’ll work something out.
        </p>
        <div className="mt-8">
          <PlanTabs value={model} onChange={setModel} />
        </div>
      </Reveal>

      <div className="container-page">
        <PlanGrid model={model} />

        <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-brand-100 bg-brand-50 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight md:text-[26px]">Not sure which one is right?</h3>
            <p className="mt-2 text-[14px] text-neutral-600">
              Totally normal. Tell us a little about your project and we’ll point you to the plan that makes sense — even
              if it’s the smaller one.
            </p>
          </div>
          <Button to="/pricing" icon className="px-6 py-3.5">
            Compare plans in detail
          </Button>
        </div>
      </div>
    </section>
  )
}
