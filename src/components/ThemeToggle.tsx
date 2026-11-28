'use client'

import { useEffect, useState } from 'react'

/** Key in localStorage; the inline script in app/layout.tsx reads the same key before paint. */
export const THEME_KEY = 'theme'

/** Runs before the page paints so dark-mode visitors never see a white flash. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})()`

function applyTheme(dark: boolean) {
  const root = document.documentElement
  // Switch instantly: without this, every element's own colour transition would lag behind.
  root.classList.add('theme-switching')
  root.classList.toggle('dark', dark)
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
}

export default function ThemeToggle({ className = '' }: { className?: string }) {
  // null until mounted: the server can't know the visitor's theme.
  const [dark, setDark] = useState<boolean | null>(null)

  useEffect(() => {
    // Re-apply the saved/system theme. Normally the inline script already did this, but if React
    // ever re-renders <html> on the client (e.g. after a not-found), the class would be lost.
    let saved: string | null = null
    try {
      saved = localStorage.getItem(THEME_KEY)
    } catch {}
    const wantDark = saved === 'dark' || (saved !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.classList.toggle('dark', wantDark)
    setDark(wantDark)
    // Follow the system setting until the visitor picks a theme themselves.
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem(THEME_KEY)
      } catch {}
      if (saved) return
      applyTheme(e.matches)
      setDark(e.matches)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const toggle = () => {
    const next = !document.documentElement.classList.contains('dark')
    applyTheme(next)
    setDark(next)
    try {
      localStorage.setItem(THEME_KEY, next ? 'dark' : 'light')
    } catch {}
  }

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`group relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-neutral-200 text-ink transition-colors hover:border-brand hover:text-brand ${className}`}
    >
      {/* Sun */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        className="theme-anim absolute size-[18px] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] dark:-rotate-90 dark:scale-0 dark:opacity-0"
        aria-hidden
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* Moon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="theme-anim absolute size-[18px] scale-0 rotate-90 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] dark:scale-100 dark:rotate-0 dark:opacity-100"
        aria-hidden
      >
        <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
      </svg>
    </button>
  )
}
