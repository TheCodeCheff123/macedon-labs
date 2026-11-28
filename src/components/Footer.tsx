import Link from 'next/link'
import type { ReactNode } from 'react'
import { brand, BRAND_NAME, CONTACT_EMAIL, mailto, socials } from '../data/content'
import { ArrowRight, BrandMark } from './ui'

const socialLinks: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: 'Instagram',
    href: socials.instagram,
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Behance',
    href: socials.behance,
    // Behance "Bē" mark
    icon: (
      <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden>
        <path d="M8.2 11.4c.9-.4 1.4-1.1 1.4-2.1C9.6 7.4 8.2 6.5 6.2 6.5H1.5v11h4.9c2.1 0 3.8-1 3.8-3.1 0-1.4-.7-2.5-2-3zM3.7 8.3h2.1c.8 0 1.5.2 1.5 1.1 0 .8-.6 1.1-1.3 1.1H3.7V8.3zm2.3 7.4H3.7v-2.9h2.4c1 0 1.6.4 1.6 1.5 0 1.1-.8 1.4-1.7 1.4zM15.5 7.4h4.6v1.2h-4.6zM17.9 9.8c-2.4 0-4 1.8-4 4.1 0 2.4 1.5 4 4 4 1.9 0 3.1-.9 3.7-2.7h-1.9c-.2.7-1 1-1.7 1-1.2 0-1.8-.7-1.8-1.8h5.5c.2-2.5-1.1-4.6-3.8-4.6zm-1.7 3.4c.1-.9.7-1.6 1.7-1.6s1.5.6 1.6 1.6h-3.3z" />
      </svg>
    ),
  },
  {
    label: 'Linktree',
    href: socials.linktree,
    // Linktree asterisk-and-stem mark
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden>
        <path d="M12 2.5v9M5 5.5l7 6 7-6M3.5 11.5h17M12 15.5v6" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink pt-16 text-white md:pt-20">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-3">
          <ul className="space-y-1 text-xl">
            <li><Link href="/" className="transition-colors hover:text-brand-300">Home</Link></li>
            <li><Link href="/pricing" className="transition-colors hover:text-brand-300">Pricing</Link></li>
            <li><Link href="/work" className="transition-colors hover:text-brand-300">Our Work</Link></li>
            <li><Link href="/blog" className="transition-colors hover:text-brand-300">Blog</Link></li>
            <li><Link href="/breach-to-patch" className="transition-colors hover:text-brand-300">Breach to Patch</Link></li>
            <li><a href={mailto('Referral')} className="text-neutral-500 transition-colors hover:text-brand-300">Referral</a></li>
          </ul>

          <div className="text-[14px] text-neutral-300 md:text-center">
            <p className="inline-flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-300 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              Remote
            </p>
            <a href={mailto()} className="mt-2 block transition-colors hover:text-brand-300">
              {CONTACT_EMAIL}
            </a>
            <div className="mt-8 flex gap-3 md:justify-center">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${BRAND_NAME} on ${s.label}`}
                  title={s.label}
                  className="flex size-9 items-center justify-center rounded-lg border border-neutral-700 text-neutral-200 transition-all hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 text-[14px] text-neutral-300 md:items-end md:text-right">
            <BrandMark className="w-12" />
            <p className="max-w-[220px] text-white">Got an idea you keep coming back to? We’d love to hear it.</p>
            <a href={mailto('Booking a free 20-minute call')} className="group inline-flex items-center gap-1.5 text-brand-300 transition-colors hover:text-white">
              Book a free call
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-4 text-[14px] text-neutral-300 md:grid-cols-3">
          <p>
            ©2026 {BRAND_NAME}.
            <br />
            All rights reserved
          </p>
          <Link href="/privacy" className="transition-colors hover:text-brand-300 md:text-center">Privacy Policy</Link>
          <p className="md:text-right">Made with care.</p>
        </div>

        <img src={brand.logoOnDark} alt={BRAND_NAME} className="mt-16 w-full pb-10 md:mt-24 md:pb-14" />
      </div>
    </footer>
  )
}
