import type { CSSProperties, ReactNode } from 'react'
import type { Project } from '../data/content'

/**
 * Illustrative UI mockups for project cards, drawn with plain elements so they
 * stay crisp at any size and pick up each project's accent colour.
 * Swap for real screenshots (<img>) when you have them.
 */

const Bar = ({ w, className = '', style }: { w: string; className?: string; style?: CSSProperties }) => (
  <span className={`block h-2 rounded-full bg-neutral-200 ${className}`} style={{ width: w, ...style }} />
)

function Browser({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-25px_rgba(10,10,10,0.35)] ring-1 ring-black/5 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-neutral-100 px-3 py-2">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 h-3 w-1/3 rounded-full bg-neutral-100" />
      </div>
      {children}
    </div>
  )
}

function Dashboard({ accent }: { accent: string }) {
  const bars = [40, 65, 52, 80, 58, 92, 70]
  return (
    <Browser className="pv-float w-[88%]">
      <div className="flex">
        <aside className="hidden w-[18%] flex-col gap-3 border-r border-neutral-100 p-3 sm:flex">
          <span className="size-5 rounded-md" style={{ background: accent }} />
          {[70, 55, 80, 60, 50].map((w, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="size-2 rounded-sm" style={{ background: i === 0 ? accent : '#e5e5e5' }} />
              <Bar w={`${w}%`} className="h-1.5" />
            </span>
          ))}
        </aside>
        <div className="flex-1 space-y-3 p-3 md:p-4">
          <div className="grid grid-cols-3 gap-2">
            {['$84.2k', '12,480', '3.4%'].map((v, i) => (
              <div key={v} className="rounded-lg border border-neutral-100 p-2">
                <Bar w="50%" className="h-1.5" />
                <p className="mt-1.5 text-[10px] font-semibold md:text-[13px]">{v}</p>
                <span className="mt-1 block text-[8px] font-medium md:text-[9px]" style={{ color: i === 2 ? '#e11d48' : accent }}>
                  {i === 2 ? '▼ 0.4%' : '▲ 12%'}
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1.6fr_1fr] gap-2">
            <div className="rounded-lg border border-neutral-100 p-2">
              <Bar w="35%" className="h-1.5" />
              <svg viewBox="0 0 200 70" className="mt-2 w-full" aria-hidden>
                <defs>
                  <linearGradient id={`g-${accent}`} x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={accent} stopOpacity="0.25" />
                    <stop offset="1" stopColor={accent} stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 55 C25 50 35 30 60 34 S100 52 120 30 S165 8 200 14 V70 H0Z" fill={`url(#g-${accent})`} />
                <path
                  d="M0 55 C25 50 35 30 60 34 S100 52 120 30 S165 8 200 14"
                  fill="none"
                  stroke={accent}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  pathLength={1}
                  className="pv-draw"
                />
              </svg>
            </div>
            <div className="flex items-end gap-1 rounded-lg border border-neutral-100 p-2">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="pv-grow flex-1 rounded-t-sm"
                  style={{ height: `${h * 0.6}px`, background: i === 5 ? accent : `${accent}33`, animationDelay: `${300 + i * 60}ms` }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-1.5 rounded-lg border border-neutral-100 p-2">
            {[0, 1, 2].map((r) => (
              <div key={r} className="flex items-center gap-2">
                <span className="size-4 rounded-full bg-neutral-100" />
                <Bar w="30%" className="h-1.5" />
                <span className="ml-auto h-3 w-10 rounded-full" style={{ background: `${accent}22` }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Browser>
  )
}

function Phone({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={`relative w-[38%] max-w-[190px] rounded-[26px] bg-ink p-1.5 shadow-[0_30px_60px_-20px_rgba(10,10,10,0.45)] ${className}`}
      style={style}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[20px] bg-white">
        <span className="absolute top-1.5 left-1/2 z-10 h-3 w-12 -translate-x-1/2 rounded-full bg-ink" />
        {children}
      </div>
    </div>
  )
}

function Mobile({ accent }: { accent: string }) {
  return (
    <div className="flex w-full items-center justify-center gap-[6%]">
      <Phone className="pv-float -rotate-6" style={{ animationDelay: '-1.5s' }}>
        <div className="space-y-2 p-3 pt-7">
          <Bar w="45%" className="h-1.5" />
          <p className="text-[11px] font-semibold md:text-[13px]">Good morning</p>
          <div className="rounded-xl p-2.5 text-white" style={{ background: accent }}>
            <p className="text-[8px] opacity-80 md:text-[9px]">Next appointment</p>
            <p className="text-[10px] font-semibold md:text-[11px]">Today, 10:30</p>
            <div className="mt-2 flex items-center gap-1.5">
              <span className="size-4 rounded-full bg-white/40" />
              <span className="h-1.5 w-12 rounded-full bg-white/50" />
            </div>
          </div>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-2 rounded-lg border border-neutral-100 p-1.5">
              <span className="size-5 rounded-full" style={{ background: `${accent}${i ? '22' : '55'}` }} />
              <div className="flex-1 space-y-1">
                <Bar w="70%" className="h-1.5" />
                <Bar w="40%" className="h-1" />
              </div>
            </div>
          ))}
        </div>
      </Phone>
      <Phone className="pv-float translate-y-4 rotate-3">
        <div className="relative h-full" style={{ background: `linear-gradient(160deg, ${accent}, #0a0a0a)` }}>
          <span className="absolute top-8 right-3 h-14 w-10 rounded-lg border-2 border-white/60 bg-white/20" />
          <div className="absolute inset-x-0 top-1/3 flex flex-col items-center gap-2">
            <span className="size-12 rounded-full bg-white/25 ring-4 ring-white/10" />
            <span className="h-1.5 w-16 rounded-full bg-white/60" />
            <span className="h-1 w-10 rounded-full bg-white/40" />
          </div>
          <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2.5">
            <span className="size-7 rounded-full bg-white/25" />
            <span className="size-7 rounded-full bg-[#ef4444]" />
            <span className="size-7 rounded-full bg-white/25" />
          </div>
        </div>
      </Phone>
    </div>
  )
}

function Website({ accent }: { accent: string }) {
  return (
    <Browser className="pv-float w-[88%]">
      <div className="flex items-center justify-between px-4 py-2.5">
        <span className="flex items-center gap-1.5">
          <span className="size-3.5 rounded-full" style={{ background: accent }} />
          <Bar w="40px" className="h-1.5" />
        </span>
        <span className="hidden gap-3 sm:flex">
          {[28, 32, 24].map((w) => (
            <Bar key={w} w={`${w}px`} className="h-1.5" />
          ))}
        </span>
        <span className="h-4 w-12 rounded-full" style={{ background: accent }} />
      </div>
      <div className="grid grid-cols-[1.2fr_1fr] gap-4 px-4 pt-3 pb-5 md:px-6 md:pt-6 md:pb-8">
        <div className="space-y-2.5">
          <span className="inline-block rounded-full px-2 py-0.5 text-[8px] font-medium md:text-[9px]" style={{ background: `${accent}18`, color: accent }}>
            Rates from 5.9% APR
          </span>
          <p className="text-[15px] leading-[1.05] font-semibold tracking-tight md:text-[24px]">
            Home loans,
            <br />
            minus the jargon.
          </p>
          <Bar w="85%" className="h-1.5" />
          <Bar w="65%" className="h-1.5" />
          <div className="flex gap-2 pt-1">
            <span className="h-5 w-16 rounded-md md:h-6 md:w-20" style={{ background: accent }} />
            <span className="h-5 w-14 rounded-md border border-neutral-200 md:h-6 md:w-16" />
          </div>
        </div>
        <div className="space-y-2 rounded-xl border border-neutral-100 p-3 shadow-sm">
          <Bar w="50%" className="h-1.5" />
          <p className="text-[13px] font-semibold md:text-[18px]">$2,184<span className="text-[9px] font-normal text-neutral-400">/mo</span></p>
          {[62, 40].map((v, i) => (
            <div key={i} className="space-y-1">
              <Bar w="40%" className="h-1" />
              <div className="relative h-1.5 rounded-full bg-neutral-100">
                <span className="pv-slide absolute inset-y-0 left-0 rounded-full" style={{ width: `${v}%`, background: accent, animationDelay: `${400 + i * 200}ms` }} />
                <span className="absolute top-1/2 size-3 -translate-y-1/2 rounded-full border-2 bg-white" style={{ left: `calc(${v}% - 6px)`, borderColor: accent }} />
              </div>
            </div>
          ))}
          <span className="block h-5 rounded-md" style={{ background: `${accent}18` }} />
        </div>
      </div>
    </Browser>
  )
}

function Brand({ accent }: { accent: string }) {
  return (
    <div className="grid w-[88%] grid-cols-3 grid-rows-2 gap-2.5 md:gap-3">
      <div className="pv-tile col-span-2 flex items-center justify-center rounded-2xl bg-ink p-4" style={{ animationDelay: '0ms' }}>
        <div className="flex items-center gap-2.5 text-[#f6ead8]">
          <svg viewBox="0 0 40 40" className="size-8 md:size-11" aria-hidden>
            <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M20 9c5 6 5 16 0 22-5-6-5-16 0-22z" fill={accent} />
          </svg>
          <span className="font-serif text-[18px] leading-none tracking-tight md:text-[28px]">
            Oak <span style={{ color: accent }}>&amp;</span> Ember
          </span>
        </div>
      </div>
      <div className="pv-tile flex flex-col justify-end rounded-2xl p-3 text-white" style={{ background: accent, animationDelay: '80ms' }}>
        <span className="font-serif text-[26px] leading-none md:text-[40px]">Aa</span>
        <span className="text-[8px] opacity-80 md:text-[9px]">Fraunces / Inter</span>
      </div>
      <div className="pv-tile flex items-end justify-center rounded-2xl bg-[#f6ead8] p-3" style={{ animationDelay: '160ms' }}>
        <div className="relative h-[85%] w-[55%] rounded-t-md rounded-b-lg bg-[#2b1d14] shadow-lg">
          <span className="absolute inset-x-0 top-[12%] mx-auto h-1 w-[70%] rounded-full bg-[#f6ead8]/30" />
          <span className="absolute top-[38%] left-1/2 aspect-square w-[46%] -translate-x-1/2 rounded-full border-2" style={{ borderColor: accent }} />
        </div>
      </div>
      <div className="pv-tile col-span-2 grid grid-cols-4 overflow-hidden rounded-2xl" style={{ animationDelay: '240ms' }}>
        {['#2b1d14', accent, '#f6ead8', '#7c8b6f'].map((c) => (
          <div key={c} className="flex items-end p-2" style={{ background: c }}>
            <span className={`text-[8px] font-medium md:text-[9px] ${c === '#f6ead8' ? 'text-[#2b1d14]' : 'text-white/80'}`}>{c.toUpperCase()}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Commerce({ accent }: { accent: string }) {
  const products = [
    { bg: '#fde7ea', shape: 'rounded-full' },
    { bg: '#eef2ff', shape: 'rounded-xl' },
    { bg: '#fef3c7', shape: 'rounded-[40%_60%_55%_45%]' },
  ]
  return (
    <div className="relative w-[88%]">
      <Browser className="pv-float">
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="text-[11px] font-semibold tracking-[0.2em] md:text-[13px]">VELA</span>
          <span className="relative">
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M6 7h12l-1 13H7L6 7zM9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className="absolute -top-1 -right-1.5 flex size-3 items-center justify-center rounded-full text-[7px] text-white" style={{ background: accent }}>
              2
            </span>
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 px-4 pb-4 md:gap-3">
          {products.map((p, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex aspect-[4/5] items-center justify-center rounded-lg" style={{ background: p.bg }}>
                <span className={`size-[45%] ${p.shape}`} style={{ background: i === 0 ? accent : `${accent}${i === 1 ? '66' : '99'}` }} />
              </div>
              <Bar w="70%" className="h-1.5" />
              <p className="text-[9px] font-semibold md:text-[11px]">${[48, 36, 62][i]}.00</p>
            </div>
          ))}
        </div>
      </Browser>
      <div className="pv-cart absolute -right-[4%] -bottom-[8%] w-[42%] space-y-2 rounded-xl bg-white p-3 shadow-[0_20px_40px_-15px_rgba(10,10,10,0.4)] ring-1 ring-black/5">
        <p className="text-[9px] font-semibold md:text-[11px]">Added to bag</p>
        <div className="flex items-center gap-2">
          <span className="size-6 rounded-md" style={{ background: '#fde7ea' }} />
          <div className="flex-1 space-y-1">
            <Bar w="80%" className="h-1.5" />
            <Bar w="40%" className="h-1" />
          </div>
        </div>
        <span className="block rounded-md py-1 text-center text-[8px] font-medium text-white md:text-[10px]" style={{ background: accent }}>
          Checkout
        </span>
      </div>
    </div>
  )
}

export default function ProjectVisual({ project }: { project: Project }) {
  const { accent } = project
  switch (project.visual) {
    case 'dashboard':
      return <Dashboard accent={accent} />
    case 'mobile':
      return <Mobile accent={accent} />
    case 'website':
      return <Website accent={accent} />
    case 'brand':
      return <Brand accent={accent} />
    case 'commerce':
      return <Commerce accent={accent} />
  }
}
