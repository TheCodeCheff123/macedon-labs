'use client'

import { useEffect, useRef } from 'react'
import { brand } from '../data/content'

/**
 * A field of tiny MacedonLabs marks that breathes on its own and reacts to the pointer:
 * marks near the cursor grow, turn brand purple and drift away; a click sends a ripple.
 * Pauses off-screen and in background tabs; static when reduced motion is requested.
 */
const SPACING = 24 // px between marks
const BASE = 7 // resting mark size (px)
const RADIUS = 170 // cursor influence radius (px)
const GREY = '#c9c9cf'
const GREY_DARK = '#3a3a44'
const isDark = () => document.documentElement.classList.contains('dark')

function tinted(img: HTMLImageElement, color: string, size: number) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')!
  g.drawImage(img, 0, 0, size, size)
  g.globalCompositeOperation = 'source-in'
  g.fillStyle = color
  g.fillRect(0, 0, size, size)
  return c
}

export default function LogoField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = false
    let grey: HTMLCanvasElement | null = null
    let purple: HTMLImageElement | null = null
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: 0, target: 0 }
    const ripples: { x: number; y: number; t0: number }[] = []

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(0)
    }

    const draw = (now: number) => {
      if (!grey || !purple) return
      const t = now / 1000
      // ease the pointer and its strength for a fluid feel
      pointer.x += (pointer.tx - pointer.x) * 0.18
      pointer.y += (pointer.ty - pointer.y) * 0.18
      pointer.active += (pointer.target - pointer.active) * 0.08
      for (let i = ripples.length - 1; i >= 0; i--) if (now - ripples[i].t0 > 1400) ripples.splice(i, 1)

      ctx.clearRect(0, 0, w, h)
      const cols = Math.ceil(w / SPACING) + 1
      const rows = Math.ceil(h / SPACING) + 1
      const ox = (w - (cols - 1) * SPACING) / 2
      const oy = (h - (rows - 1) * SPACING) / 2

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x = ox + c * SPACING
          let y = oy + r * SPACING

          // idle breathing wave travelling diagonally
          const wave = reduced ? 0 : Math.sin(t * 1.6 - (c + r) * 0.35) * 0.5 + 0.5

          // cursor influence
          const dx = x - pointer.x
          const dy = y - pointer.y
          const d = Math.hypot(dx, dy)
          let k = Math.max(0, 1 - d / RADIUS) * pointer.active
          k = k * k * (3 - 2 * k) // smoothstep

          // click ripples: a ring that travels outward
          for (const rp of ripples) {
            const age = (now - rp.t0) / 1000
            const rr = age * 520
            const dd = Math.hypot(x - rp.x, y - rp.y)
            const ring = Math.max(0, 1 - Math.abs(dd - rr) / 46) * (1 - age / 1.4)
            k = Math.max(k, ring)
          }

          if (d > 0 && k > 0) {
            const push = k * 9
            x += (dx / d) * push
            y += (dy / d) * push
          }

          const size = BASE + wave * 1.6 + k * 11
          const half = size / 2
          const greyAlpha = (0.35 + wave * 0.35) * (1 - k)
          if (greyAlpha > 0.01) {
            ctx.globalAlpha = greyAlpha
            ctx.drawImage(grey, x - half, y - half, size, size)
          }
          if (k > 0.01) {
            ctx.globalAlpha = Math.min(1, k * 1.2)
            ctx.drawImage(purple, x - half, y - half, size, size)
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = (now: number) => {
      draw(now)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (reduced || raf || !visible || document.hidden) return
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const inside = x > -RADIUS && y > -RADIUS && x < r.width + RADIUS && y < r.height + RADIUS
      pointer.tx = x
      pointer.ty = y
      if (pointer.x < -9000) {
        pointer.x = x
        pointer.y = y
      }
      pointer.target = inside ? 1 : 0
    }
    const onLeave = () => (pointer.target = 0)
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      if (x >= 0 && y >= 0 && x <= r.width && y <= r.height) ripples.push({ x, y, t0: performance.now() })
    }
    const onVisibility = () => (document.hidden ? stop() : start())

    const img = new Image()
    img.src = brand.icon
    img.onload = () => {
      grey = tinted(img, isDark() ? GREY_DARK : GREY, 64)
      purple = img
      resize()
      start()
    }

    // Re-tint the resting marks when the theme flips.
    let wasDark = isDark()
    const themeObserver = new MutationObserver(() => {
      if (!purple || isDark() === wasDark) return
      wasDark = isDark()
      grey = tinted(img, isDark() ? GREY_DARK : GREY, 64)
      resize()
    })
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stop()
      themeObserver.disconnect()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={`pointer-events-none size-full ${className}`} />
}
