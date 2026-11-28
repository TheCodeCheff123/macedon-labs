'use client'

import { useState } from 'react'
import { mailto, type CompareCell, type CompareTableData, type Plan } from '../data/content'
import { Check, Chevron } from './ui'

// Phones: label + the selected plan. Desktop: label + all three plans.
const COLS = 'grid-cols-[1.1fr_1fr] md:grid-cols-[minmax(170px,1.1fr)_repeat(3,minmax(170px,1fr))]'

function Cell({ value, highlighted }: { value: CompareCell; highlighted?: boolean }) {
  if (value === true)
    return (
      <span
        className={`inline-flex size-6 items-center justify-center rounded-full ${
          highlighted ? 'bg-brand text-white' : 'bg-neutral-100 text-ink'
        }`}
        aria-label="Included"
      >
        <Check className="size-3.5" />
      </span>
    )
  if (value === false)
    return (
      <span className="text-neutral-300" aria-label="Not included">
        —
      </span>
    )
  return <span className="text-[13px] leading-snug text-neutral-700">{value}</span>
}

const planIcons = [
  // Starter: sparkle
  <path key="s" d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  // Pro: asterisk/snowflake
  <path key="p" d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" />,
  // Team: star
  <path key="t" d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" />,
]

export default function CompareTable({ plans, data }: { plans: Plan[]; data: CompareTableData }) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const hi = plans.findIndex((p) => p.highlighted)
  const [mobilePlan, setMobilePlan] = useState(hi >= 0 ? hi : 0)
  /** Columns other than the selected one are hidden on phones. */
  const colVis = (i: number) => (i === mobilePlan ? '' : 'hidden md:flex')

  return (
    <div>
      {/* Phone-only plan switcher */}
      <div className="mb-4 grid grid-cols-3 gap-1 rounded-xl border border-neutral-200 p-1 md:hidden" role="tablist" aria-label="Choose a plan to compare">
        {plans.map((p, i) => (
          <button
            key={p.name}
            role="tab"
            aria-selected={mobilePlan === i}
            onClick={() => setMobilePlan(i)}
            className={`rounded-lg px-2 py-2 text-[13px] leading-tight transition-colors ${
              mobilePlan === i ? (i === hi ? 'bg-brand text-white' : 'bg-ink text-white') : 'text-neutral-600'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div role="table" aria-label="Compare plans">
        {/* Plan header — sticks under the site header while scrolling the table */}
        <div
          role="row"
          className={`grid ${COLS} items-end gap-x-3 border-b border-neutral-200 bg-white/95 pt-4 pb-6 backdrop-blur md:sticky md:top-[108px] md:z-20`}
        >
          <h2 role="columnheader" className="text-[30px] leading-[1.05] font-semibold tracking-tight md:text-[44px]">
            Compare
            <br />
            Plans
          </h2>
          {plans.map((p, i) => (
            <div key={p.name} role="columnheader" className={`flex flex-col gap-3 ${colVis(i)}`}>
              <p className="flex items-center gap-2 text-[19px] font-normal tracking-tight md:text-[22px]">
                <svg
                  viewBox="0 0 24 24"
                  className={`size-5 ${i === hi ? 'text-brand' : 'text-neutral-400'}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {planIcons[i]}
                </svg>
                {p.name}
              </p>
              <a
                href={mailto(`${p.name} plan`)}
                className={`rounded-lg py-3 text-center text-[14px] transition-colors ${
                  i === hi
                    ? 'bg-brand text-white hover:bg-brand-600'
                    : 'border border-neutral-200 hover:border-brand hover:text-brand'
                }`}
              >
                {data.ctas[i]}
              </a>
            </div>
          ))}
        </div>

        {data.groups.map((g) => {
          const isCollapsed = collapsed[g.title]
          return (
            <div key={g.title} role="rowgroup">
              <button
                onClick={() => setCollapsed((c) => ({ ...c, [g.title]: !c[g.title] }))}
                aria-expanded={!isCollapsed}
                className="group flex w-full items-center justify-between border-b border-neutral-200 py-5 text-left text-[17px] font-medium md:static"
              >
                {g.title}
                <span
                  className={`flex size-7 items-center justify-center rounded-full bg-neutral-100 transition-all group-hover:bg-brand-50 group-hover:text-brand ${
                    isCollapsed ? '' : 'rotate-180'
                  }`}
                >
                  <Chevron className="size-4" />
                </span>
              </button>
              <div className={`grid transition-all duration-500 ease-out ${isCollapsed ? 'grid-rows-[0fr] opacity-0' : 'grid-rows-[1fr] opacity-100'}`}>
                <div className="overflow-hidden">
                  {g.rows.map((r) => (
                    <div
                      key={r.label}
                      role="row"
                      className={`grid ${COLS} items-center gap-x-3 border-b border-neutral-100 transition-colors hover:bg-neutral-50`}
                    >
                      <span role="rowheader" className="py-4 pr-3 text-[14px] text-neutral-600">
                        {r.label}
                      </span>
                      {r.cells.map((c, i) => (
                        <span
                          key={i}
                          role="cell"
                          className={`flex h-full items-center py-4 ${colVis(i)} ${i === hi ? '-mx-1.5 bg-brand-50/60 px-1.5' : ''}`}
                        >
                          <Cell value={c} highlighted={i === hi} />
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
