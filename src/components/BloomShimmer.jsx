import { useEffect, useRef } from 'react'
import bloomSrc from '../assets/bloom/bloom.webp'
import points from '../assets/bloom/bloom-points.json'
import './BloomShimmer.css'

/*
 * A still stipple rose in full bloom. Small four-point twinkles come and go
 * along its petal edges, and every few seconds a glint runs up the stem.
 *
 * points.edge: [x, y, weight] as fractions of the drawing (bright rims and outline)
 * points.stem: [x, y] from the bottom of the stem up into the bloom
 *
 * The drawing is a plain <img>; only the glints are drawn on a canvas.
 * The canvas bleeds past the drawing so twinkles on the outline are never cut off.
 * Reduced motion: the rose shows with no glints.
 */

const MAX_GLINTS = 9
const BLEED = 0.08
const STEM_RUN_SECONDS = 1.6

function toRgb(color) {
  const probe = document.createElement('canvas').getContext('2d')
  probe.fillStyle = color
  const hex = probe.fillStyle
  if (hex.startsWith('#')) {
    const n = parseInt(hex.slice(1), 16)
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`
  }
  return '255,250,242'
}

export default function BloomShimmer({ className = '' }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = canvas.getContext('2d')
    const glint = getComputedStyle(wrap).getPropertyValue('--bloom-glint').trim() || '#fffaf2'
    const rgb = toRgb(glint)

    let cw = 0
    let ch = 0
    let drawW = 0
    let drawH = 0
    let dpr = 1
    let raf = 0
    let last = 0
    let time = 0
    let glints = []
    let nextGlint = 0
    let runner = null
    let nextRun = 2

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(2, window.devicePixelRatio || 1)
      cw = r.width
      ch = r.height
      drawW = cw / (1 + 2 * BLEED)
      drawH = ch / (1 + 2 * BLEED)
      canvas.width = Math.round(cw * dpr)
      canvas.height = Math.round(ch * dpr)
    }

    const at = (fx, fy) => [drawW * BLEED + fx * drawW, drawH * BLEED + fy * drawH]

    const twinkle = (x, y, size, a) => {
      if (a <= 0) return
      ctx.save()
      ctx.translate(x, y)
      ctx.globalAlpha = a
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 1.4)
      halo.addColorStop(0, `rgba(${rgb},.55)`)
      halo.addColorStop(1, `rgba(${rgb},0)`)
      ctx.fillStyle = halo
      ctx.beginPath()
      ctx.arc(0, 0, size * 1.4, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = `rgb(${rgb})`
      for (const [w, h] of [[size * 0.16, size], [size, size * 0.16]]) {
        ctx.beginPath()
        ctx.moveTo(0, -h)
        ctx.quadraticCurveTo(w * 0.2, -w * 0.2, w, 0)
        ctx.quadraticCurveTo(w * 0.2, w * 0.2, 0, h)
        ctx.quadraticCurveTo(-w * 0.2, w * 0.2, -w, 0)
        ctx.quadraticCurveTo(-w * 0.2, -w * 0.2, 0, -h)
        ctx.fill()
      }
      ctx.restore()
    }

    const frame = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0
      last = now
      time += dt
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, cw, ch)

      /* sizes were tuned on a drawing about 600px wide */
      const k = Math.max(0.6, Math.min(1.3, drawW / 600))

      /* twinkles on the rims: a few at a time, each a brief swell */
      if (time > nextGlint && glints.length < MAX_GLINTS) {
        const p = points.edge[Math.floor(Math.random() * points.edge.length)]
        glints.push({ p, born: time, life: 0.7 + Math.random() * 0.8, size: (8 + Math.random() * 8) * p[2] + 5 })
        nextGlint = time + 0.08 + Math.random() * 0.28
      }
      glints = glints.filter((g) => time - g.born < g.life)
      for (const g of glints) {
        const u = (time - g.born) / g.life
        const a = Math.sin(u * Math.PI) ** 2
        twinkle(...at(g.p[0], g.p[1]), g.size * k * (0.6 + 0.4 * a), a * 0.95)
      }

      /* now and then a glint runs up the stem into the bloom */
      if (!runner && time > nextRun) runner = { born: time }
      if (runner) {
        const u = (time - runner.born) / STEM_RUN_SECONDS
        if (u >= 1) {
          runner = null
          nextRun = time + 4 + Math.random() * 4
        } else {
          const s = points.stem
          const f = u * (s.length - 1)
          const i = Math.floor(f)
          const t = f - i
          const A = s[i]
          const B = s[Math.min(s.length - 1, i + 1)]
          twinkle(...at(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t), 9 * k, Math.sin(u * Math.PI) * 0.9)
        }
      }

      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (raf) return
      last = 0
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    io.observe(wrap)

    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      className={`bloom-shimmer ${className}`.trim()}
      role="img"
      aria-label="A stipple rose in full bloom, catching small glints of light along its petals"
    >
      <img className="bloom-shimmer__img" src={bloomSrc} alt="" draggable="false" />
      <canvas ref={canvasRef} className="bloom-shimmer__glints" aria-hidden="true" />
    </div>
  )
}
