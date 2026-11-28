'use client'

import { useEffect, useRef, useState, type ComponentProps, type CSSProperties, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { brand } from '../data/content'

type ButtonProps = ComponentProps<'a'> & {
  variant?: 'dark' | 'light'
  icon?: boolean
  /** Internal route (e.g. "/pricing"). Renders a router Link instead of an anchor. */
  to?: string
}

/**
 * Click handler for in-page anchors like "#faq": scrolls if the section is on this
 * page, otherwise goes to the home page section.
 */
export function useSectionLink() {
  const router = useRouter()
  return (hash: string) => (e: { preventDefault: () => void }) => {
    if (!hash.startsWith('#')) return
    const el = document.querySelector(hash)
    e.preventDefault()
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      history.replaceState(null, '', hash)
    } else {
      router.push('/' + hash)
    }
  }
}

/** Anchor for in-page sections that also works from pages without that section. */
export function SectionLink({ href, onClick, ...rest }: ComponentProps<'a'> & { href: string }) {
  const go = useSectionLink()
  return (
    <a
      href={href}
      onClick={(e) => {
        onClick?.(e)
        go(href)(e)
      }}
      {...rest}
    />
  )
}

export function Button({ variant = 'dark', icon, to, className = '', children, ...rest }: ButtonProps) {
  const go = useSectionLink()
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-medium transition-all duration-200 active:scale-[0.98]'
  const styles =
    variant === 'dark'
      ? 'bg-ink text-snow hover:bg-brand dark:bg-brand dark:hover:bg-brand-600 hover:shadow-[0_8px_24px_-8px_rgb(150_56_245/0.6)]'
      : 'bg-white text-ink border border-neutral-300 hover:border-brand hover:text-brand'
  const content = (
    <>
      {children}
      {icon && <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  )
  const cls = `group ${base} ${styles} ${className}`
  if (to) {
    return (
      <Link href={to} className={cls} onClick={rest.onClick}>
        {content}
      </Link>
    )
  }
  const { href, onClick, ...anchorRest } = rest
  return (
    <a
      className={cls}
      href={href}
      onClick={(e) => {
        onClick?.(e)
        if (href?.startsWith('#')) go(href)(e)
      }}
      {...anchorRest}
    >
      {content}
    </a>
  )
}

/**
 * The MacedonLabs sun: the core stays still while the rays turn slowly around it.
 * Size it with width classes (e.g. "w-[0.9em]" inside a heading).
 */
export function BrandMark({ className = '', spin = true, label }: { className?: string; spin?: boolean; label?: string }) {
  return (
    <span
      className={`group/mark relative inline-block aspect-square shrink-0 align-middle ${className}`}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <img src={brand.iconRays} alt="" className={`absolute inset-0 size-full ${spin ? 'animate-rays' : ''}`} />
      <img
        src={brand.iconCore}
        alt=""
        className="absolute inset-0 size-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/mark:scale-110"
      />
    </span>
  )
}

/** Splits text into words that rise in one after another. */
export function AnimatedWords({ text, start = 0, step = 70 }: { text: string; start?: number; step?: number }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i} className="word-up mr-[0.22em] inline-block" style={{ animationDelay: `${start + i * step}ms` }}>
          {w}
        </span>
      ))}
    </>
  )
}

/** Fades + lifts its children in when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  className?: string
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${shown ? 'reveal-in' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[15px] text-neutral-500 ${className}`}>{children}</p>
}

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function ArrowLeft({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Chevron({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden>
      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Stars({ className = 'size-3.5' }: { className?: string }) {
  return (
    <span className="flex gap-1" aria-label="5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
          <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.7 7.3L12 17.8 5.7 21.5l1.7-7.3L2 9.5l7.1-.6L12 2z" />
        </svg>
      ))}
    </span>
  )
}

/** Heading where each word is a span, with optional inline images between words. */
export function WordHeading({
  parts,
  className = '',
  as: Tag = 'h2',
}: {
  parts: (string | { img: string; className?: string })[]
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <Tag className={className}>
      {parts.map((p, i) =>
        typeof p === 'string' ? (
          <span key={i} className="mr-[0.22em] inline-block">
            {p}
          </span>
        ) : (
          <img key={i} src={p.img} alt="" className={`mr-[0.22em] inline-block align-middle ${p.className ?? 'h-[0.8em]'}`} />
        ),
      )}
    </Tag>
  )
}
