'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { brand, BRAND_NAME, mailto, navLinks } from '../data/content'
import ThemeToggle from './ThemeToggle'
import { ArrowRight, Button, SectionLink } from './ui'

function NavItem({ label, to, onClick, mobile }: { label: string; to: string; onClick?: () => void; mobile?: boolean }) {
  const pathname = usePathname()
  const base = mobile ? 'text-lg' : 'text-[14px]'
  // In-page anchors (e.g. "#faq") stay plain links; routes use NavLink for active state.
  if (to.startsWith('mailto:')) {
    return (
      <a href={to} onClick={onClick} className={`${base} text-ink transition-colors hover:text-brand`}>
        {label}
      </a>
    )
  }
  if (to.startsWith('#')) {
    return (
      <SectionLink href={to} onClick={onClick} className={`${base} text-ink transition-colors hover:text-brand`}>
        {label}
      </SectionLink>
    )
  }
  // Active for the exact page and anything below it (e.g. /blog/some-article); Home only on "/".
  const isActive = to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`)
  return (
    <Link
      href={to}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={`${base} transition-colors hover:text-brand ${isActive ? 'text-brand' : 'text-ink'}`}
    >
      {label}
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50">
      <Link
        href="/pricing"
        className="group flex items-center justify-center gap-2 bg-brand px-4 py-2 text-[13px] font-medium text-snow"
      >
        <span>
          <span className="hidden sm:inline">Not sure yet? </span>See what one month with us looks like
        </span>
        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
      </Link>
      <nav className="border-b border-neutral-100 bg-white/90 backdrop-blur">
        <div className="container-page flex h-[70px] items-center justify-between">
          <Link href="/" aria-label={`${BRAND_NAME} home`} onClick={close}>
            <img src={brand.logo} alt={BRAND_NAME} className="h-[30px] w-auto md:h-9 dark:hidden" />
            <img src={brand.logoOnDark} alt={BRAND_NAME} className="hidden h-[30px] w-auto md:h-9 dark:block" />
          </Link>

          <ul className="hidden items-center gap-6 lg:flex xl:gap-7">
            {navLinks.map((l) => (
              <li key={l.label}>
                <NavItem label={l.label} to={l.to} />
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2.5 lg:flex">
            <ThemeToggle />
            <Button href={mailto('Hello MacedonLabs')} className="px-4 py-2.5 text-[14px]">
              Say hello
            </Button>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle className="border-transparent" />
            <button
              className="flex size-10 flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`h-0.5 w-6 bg-current text-ink transition ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`h-0.5 w-6 bg-current text-ink transition ${open ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-6 bg-current text-ink transition ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>

        {open && (
          <div className="container-page flex flex-col gap-4 pb-6 lg:hidden">
            {navLinks.map((l) => (
              <NavItem key={l.label} label={l.label} to={l.to} onClick={close} mobile />
            ))}
            <Button href={mailto('Hello MacedonLabs')} onClick={close}>
              Say hello
            </Button>
          </div>
        )}
      </nav>
    </header>
  )
}
