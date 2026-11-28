'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { assets } from '../data/content'
import LogoField from './LogoField'

/**
 * Animated "automation" flowchart under the hero.
 *
 * Sequence: each card pops in, then the arrow to the next card draws itself.
 * Once the whole flow is revealed, a brand-coloured pulse keeps travelling
 * along the arrows in order, so the diagram reads as a running workflow.
 *
 * Desktop/tablet: the original 1024×249 layout, scaled to the container.
 * Mobile: a vertical flow of the key steps.
 */

const BRAND = "#9638f5" // keep in sync with --color-brand in index.css
const STEP = 0.55 // seconds between steps in the reveal
const PULSE_CYCLE = 5 // seconds for one full pulse run through all arrows

type Card = { src: string; x: number; y: number; w: number; alt: string }
type Arrow = {
  x: number
  y: number
  w: number
  viewBox: string
  line: string
  head: string
  /** true when the arrow points toward the path's start (draws end → start) */
  reverse?: boolean
  dot?: { cx: number; cy: number }
}

// Positions measured from the original site at 1024px wide.
const cards: Card[] = [
  { src: assets.heroCards[0], x: 56, y: 88, w: 191, alt: 'Plan: select a design plan' },
  { src: assets.heroCards[1], x: 402, y: 28, w: 220, alt: 'Fit check: start with discovery call' },
  { src: assets.heroCards[2], x: 760, y: 72, w: 172, alt: 'Finalise: scope and pricing' },
  { src: assets.heroCards[3], x: 727, y: 157, w: 95, alt: 'Review with your designer' },
  { src: assets.heroCards[4], x: 491, y: 151, w: 191, alt: 'Onboarding: setup and kickoff call' },
  { src: assets.heroCards[5], x: 319, y: 148, w: 151, alt: 'Your design team' },
  { src: assets.heroCards[6], x: 168, y: 168, w: 114, alt: 'Design begins' },
]

const arrows: Arrow[] = [
  {
    x: 158, y: 52, w: 239, viewBox: '0 0 342 99',
    line: 'M4.27 93.89 L144.7 93.89 A44.4 44.4 0 0 0 188.7 49.89 A44.4 44.4 0 0 1 232.7 5.89 L335 5.89',
    head: 'M334.61 0.23L340.83 5.9L334.61 11.55',
    dot: { cx: 4.27, cy: 93.89 },
  },
  {
    x: 555, y: 50, w: 205, viewBox: '0 0 298 83',
    line: 'M4.27 4.27 L134.9 4.27 A36 36 0 0 1 170.9 40.27 A36 36 0 0 0 206.9 76.27 L292 76.27',
    head: 'M292.83 70.61L297.36 75.9L292.83 81.92',
    dot: { cx: 4.27, cy: 4.27 },
  },
  {
    x: 826, y: 134, w: 38, viewBox: '0 0 56 80',
    line: 'M1 72 L15 72 A40 40 0 0 0 55 32 L55 0',
    head: 'M8.07 64.93L0.29 71.29L8.07 79.07',
    reverse: true,
  },
  {
    x: 682, y: 178, w: 44, viewBox: '0 0 63 15',
    line: 'M1 7.36 L63 7.36',
    head: 'M8.07 0.29L1.7 7.36L8.07 14.44',
    reverse: true,
  },
  {
    x: 287, y: 178, w: 205, viewBox: '0 0 284 12',
    line: 'M0.8 5.89 L283.8 5.89',
    head: 'M6.46 0.23L0.23 5.89L6.46 11.55',
    reverse: true,
  },
]

// Reveal timeline: card0, arrow0, card1, arrow1, … card6
const cardDelay = (i: number) => i * 2 * STEP
const arrowDelay = (i: number) => (i * 2 + 1) * STEP
const revealEnd = cardDelay(cards.length - 1) + STEP

function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, inView] as const
}

function FlowArrow({ a, index, play }: { a: Arrow; index: number; play: boolean }) {
  const delay = arrowDelay(index)
  const dir = a.reverse ? 'reverse' : 'forward'
  const pulseDelay = revealEnd + (index * PULSE_CYCLE) / arrows.length
  return (
    <svg
      viewBox={a.viewBox}
      fill="none"
      className="absolute h-auto overflow-visible"
      style={{ left: a.x, top: a.y, width: a.w }}
      aria-hidden
    >
      {/* base line, draws in during the reveal */}
      <path
        d={a.line}
        pathLength={1}
        stroke="#0A0A0A"
        strokeOpacity={0.28}
        strokeWidth={2}
        strokeLinecap="round"
        className={play ? `flow-draw flow-draw-${dir}` : 'flow-hidden'}
        style={{ animationDelay: `${delay}s` }}
      />
      {/* travelling brand pulse, loops after the reveal */}
      {play && (
        <path
          d={a.line}
          pathLength={1}
          stroke={BRAND}
          strokeWidth={3}
          strokeLinecap="round"
          className={`flow-pulse flow-pulse-${dir}`}
          style={{ animationDelay: `${pulseDelay}s`, '--pulse-cycle': `${PULSE_CYCLE}s` } as CSSProperties}
        />
      )}
      <path
        d={a.head}
        stroke="#0A0A0A"
        strokeOpacity={0.4}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={play ? 'flow-fade' : 'opacity-0'}
        style={{ animationDelay: `${delay + STEP * 0.8}s` }}
      />
      {a.dot && (
        <circle
          cx={a.dot.cx}
          cy={a.dot.cy}
          r={4.27}
          fill={BRAND}
          className={play ? 'flow-pop' : 'opacity-0'}
          style={{ animationDelay: `${delay}s`, transformOrigin: `${a.dot.cx}px ${a.dot.cy}px`, transformBox: 'view-box' }}
        />
      )}
    </svg>
  )
}

function DesktopFlow() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / 1024, 1.15)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[1180px]" style={{ height: 249 * scale }}>
      <div className="absolute top-0 left-1/2 h-[249px] w-[1024px] origin-top" style={{ transform: `translateX(-50%) scale(${scale})` }}>
        {arrows.map((a, i) => (
          <FlowArrow key={i} a={a} index={i} play={inView} />
        ))}
        {cards.map((c, i) => (
          <img
            key={c.alt}
            src={c.src}
            alt={c.alt}
            className={`absolute h-auto drop-shadow-[0_6px_16px_rgba(10,10,10,0.06)] ${inView ? 'flow-card' : 'opacity-0'}`}
            style={{ left: c.x, top: c.y, width: c.w, animationDelay: `${cardDelay(i)}s` }}
          />
        ))}
      </div>
    </div>
  )
}

/** Mobile: vertical flow of the key steps with short connectors. */
function MobileFlow() {
  const [ref, inView] = useInView<HTMLDivElement>()
  const steps = [cards[0], cards[1], cards[2], cards[4], cards[6]]
  return (
    <div ref={ref} className="mx-auto flex w-full max-w-[280px] flex-col items-center">
      {steps.map((c, i) => (
        <div key={c.alt} className="flex flex-col items-center">
          {i > 0 && (
            <svg viewBox="0 0 12 34" className="h-[34px] w-3 overflow-visible" aria-hidden>
              <path
                d="M6 1 L6 32"
                pathLength={1}
                stroke="#0A0A0A"
                strokeOpacity={0.28}
                strokeWidth={2}
                strokeLinecap="round"
                className={inView ? 'flow-draw flow-draw-forward' : 'flow-hidden'}
                style={{ animationDelay: `${(i * 2 - 1) * 0.35}s` }}
              />
              {inView && (
                <path
                  d="M6 1 L6 32"
                  pathLength={1}
                  stroke={BRAND}
                  strokeWidth={3}
                  strokeLinecap="round"
                  className="flow-pulse flow-pulse-forward [stroke-dasharray:0.35_1.5]"
                  style={{ animationDelay: `${steps.length * 0.7 + i * 0.6}s`, '--pulse-cycle': '3s' } as CSSProperties}
                />
              )}
              <path d="M1.5 27.5 L6 32 L10.5 27.5" stroke="#0A0A0A" strokeOpacity={0.4} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" className={inView ? 'flow-fade' : 'opacity-0'} style={{ animationDelay: `${(i * 2 - 1) * 0.35 + 0.3}s` }} />
            </svg>
          )}
          <img
            src={c.src}
            alt={c.alt}
            className={`h-auto drop-shadow-[0_6px_16px_rgba(10,10,10,0.06)] ${inView ? 'flow-card' : 'opacity-0'}`}
            style={{ width: Math.min(c.w, 220), animationDelay: `${i * 2 * 0.35}s` }}
          />
        </div>
      ))}
    </div>
  )
}

export default function HeroFlow() {
  return (
    <div className="relative mt-14 py-8 md:mt-16 md:py-10">
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
        <LogoField />
      </div>
      <div className="relative px-4 sm:hidden">
        <MobileFlow />
      </div>
      <div className="relative hidden px-4 sm:block">
        <DesktopFlow />
      </div>
    </div>
  )
}
