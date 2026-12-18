'use client'

import { useEffect, useRef } from 'react'

/** Snow falls from 1 December to 6 January (visitor's clock), then switches itself off. */
const isSnowSeason = (d: Date) => d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 6)

/** Lavender on the light theme, because white flakes would vanish on a white page. */
const COLOR = { light: '#a78bdb', dark: '#ffffff' }

type Flake = {
  x: number
  y: number
  size: number
  speed: number
  sway: number
  phase: number
  angle: number
  spin: number
  alpha: number
  crystal: boolean
}

const random = (min: number, max: number) => min + Math.random() * (max - min)

function makeFlake(width: number, y: number): Flake {
  // Depth: 0 is far away (small, slow, faint), 1 is close (big, fast, clear).
  const depth = Math.random() ** 1.6
  return {
    x: random(0, width),
    y,
    size: 4 + depth * 16,
    speed: 34 + depth * 56,
    sway: random(6, 22),
    phase: random(0, Math.PI * 2),
    angle: random(0, Math.PI * 2),
    spin: random(-0.5, 0.5),
    alpha: 0.4 + depth * 0.45,
    crystal: depth > 0.16,
  }
}

const SPRITE = 64

/** Draws one flake once; every frame then just stamps copies of it. */
function makeSprite(color: string, crystal: boolean) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = SPRITE
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.translate(SPRITE / 2, SPRITE / 2)
  if (!crystal) {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, SPRITE / 2)
    glow.addColorStop(0, color)
    glow.addColorStop(0.45, color)
    glow.addColorStop(1, `${color}00`)
    ctx.fillStyle = glow
    ctx.fillRect(-SPRITE / 2, -SPRITE / 2, SPRITE, SPRITE)
    return canvas
  }
  ctx.strokeStyle = color
  ctx.lineWidth = 4
  ctx.lineCap = 'round'
  for (let arm = 0; arm < 6; arm++) {
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(0, -28)
    ctx.moveTo(-8, -25)
    ctx.lineTo(0, -17)
    ctx.lineTo(8, -25)
    ctx.stroke()
    ctx.rotate(Math.PI / 3)
  }
  return canvas
}

/** Decorative snow over the whole site. Never blocks clicks, and stays off for reduced motion. */
export default function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !isSnowSeason(new Date())) return

    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0
    let height = 0
    let flakes: Flake[] = []
    let sprites = { crystal: canvas, dot: canvas }
    let frame = 0
    let last = 0

    const paintSprites = () => {
      const color = root.classList.contains('dark') ? COLOR.dark : COLOR.light
      sprites = { crystal: makeSprite(color, true), dot: makeSprite(color, false) }
    }

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const oldWidth = width
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const count = Math.round(Math.min(90, Math.max(24, (width * height) / 13000)))
      if (oldWidth) for (const f of flakes) f.x *= width / oldWidth
      // New flakes start above the screen, so the snow drifts in from the top.
      while (flakes.length < count) flakes.push(makeFlake(width, random(-height * 0.7, 0)))
      flakes.length = count
    }

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)
      flakes.forEach((f, i) => {
        f.y += f.speed * dt
        f.phase += dt * 0.8
        f.angle += f.spin * dt
        if (f.y > height + 20) f = flakes[i] = makeFlake(width, -20)
        ctx.save()
        ctx.globalAlpha = f.alpha
        ctx.translate(f.x + Math.sin(f.phase) * f.sway, f.y)
        ctx.rotate(f.angle)
        ctx.drawImage(f.crystal ? sprites.crystal : sprites.dot, -f.size / 2, -f.size / 2, f.size, f.size)
        ctx.restore()
      })
      frame = requestAnimationFrame(draw)
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      if (reduced.matches) ctx.clearRect(0, 0, width, height)
      else if (!document.hidden) {
        last = performance.now()
        frame = requestAnimationFrame(draw)
      }
    }

    paintSprites()
    resize()
    sync()

    const themeObserver = new MutationObserver(paintSprites)
    themeObserver.observe(root, { attributes: true, attributeFilter: ['class'] })
    const sizeObserver = new ResizeObserver(resize)
    sizeObserver.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    return () => {
      cancelAnimationFrame(frame)
      themeObserver.disconnect()
      sizeObserver.disconnect()
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [])

  // Above the page, below the sticky header (z-50).
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-40 size-full print:hidden" />
}
