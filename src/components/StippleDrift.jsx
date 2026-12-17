import { useEffect, useRef } from 'react'
import { POINT_COUNT, POINTS_B64, VB_H, VB_W } from './stipplePoints.js'

/*
 * The stipple-drift canvas. Dots keep the packed alpha from that file, which
 * is what fades the petals and the stem into the page. The gray page behind
 * the original file is left transparent so this section shows through.
 */

const BUCKETS = 32

export default function StippleDrift({ active = false, className = 'philosophy__canvas' }) {
  const canvasRef = useRef(null)
  const activeRef = useRef(active)
  const apiRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const raw = atob(POINTS_B64)
    const bytes = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i)
    const view = new DataView(bytes.buffer)

    const hx = new Float32Array(POINT_COUNT)
    const hy = new Float32Array(POINT_COUNT)
    const pr = new Float32Array(POINT_COUNT)
    const pa = new Float32Array(POINT_COUNT)
    const ox = new Float32Array(POINT_COUNT)
    const oy = new Float32Array(POINT_COUNT)
    const wavePhase = new Float32Array(POINT_COUNT)
    const waveFreq = new Float32Array(POINT_COUNT)

    let maxRadius = 0
    for (let p = 0; p < POINT_COUNT; p += 1) {
      const off = p * 6
      hx[p] = view.getUint16(off, true) / 8
      hy[p] = view.getUint16(off + 2, true) / 8
      pr[p] = view.getUint8(off + 4) / 200
      if (pr[p] > maxRadius) maxRadius = pr[p]
      pa[p] = view.getUint8(off + 5) / 255
      wavePhase[p] = Math.random() * Math.PI * 2
      waveFreq[p] = 0.5 + Math.random() * 0.6
    }

    const pushRadius = Math.min(VB_W, VB_H) * 0.16
    const pushStrength = pushRadius * 0.4
    const ease = 0.15
    const idleWaveReach = 1.1
    const idleWaveAmp = reducedMotion ? 0 : idleWaveReach
    const maxDotSize = maxRadius * 2

    const bucketX = Array.from({ length: BUCKETS }, () => new Float32Array(POINT_COUNT))
    const bucketY = Array.from({ length: BUCKETS }, () => new Float32Array(POINT_COUNT))
    const bucketR = Array.from({ length: BUCKETS }, () => new Float32Array(POINT_COUNT))
    const bucketCount = new Int32Array(BUCKETS)

    let mouseActive = false
    let mouseX = 0
    let mouseY = 0
    let width = 0
    let height = 0
    let scale = 1
    let offsetX = 0
    let offsetY = 0
    let frame = 0
    let looping = false
    let onScreen = false
    let lastStamp = 0
    let dotColor = '#ffffff'

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const parent = canvas.parentElement
      const slotStyle = getComputedStyle(canvas)
      const slotWFrac = parseFloat(slotStyle.getPropertyValue('--flower-slot-w'))
      const slotHFrac = parseFloat(slotStyle.getPropertyValue('--flower-slot-h'))
      let fitW = 0
      let fitH = 0

      if (parent && Number.isFinite(slotWFrac) && Number.isFinite(slotHFrac)) {
        const parentRect = parent.getBoundingClientRect()
        fitW = (slotWFrac / 100) * parentRect.width
        fitH = (slotHFrac / 100) * parentRect.height
        if (fitW > 0 && fitH > 0) {
          const slotScale = Math.min(fitW / VB_W, fitH / VB_H)
          const bleedPx = Math.ceil((pushStrength + idleWaveReach + maxDotSize) * slotScale)
          const nextBleed = `${bleedPx}px`
          if (canvas.style.getPropertyValue('--flower-bleed') !== nextBleed) {
            canvas.style.setProperty('--flower-bleed', nextBleed)
          }
        }
      }

      const canvasRect = canvas.getBoundingClientRect()
      width = canvasRect.width || canvas.offsetWidth || canvas.clientWidth
      height = canvasRect.height || canvas.offsetHeight || canvas.clientHeight
      const bufferW = Math.max(1, Math.round(width * ratio))
      const bufferH = Math.max(1, Math.round(height * ratio))
      if (canvas.width !== bufferW || canvas.height !== bufferH) {
        canvas.width = bufferW
        canvas.height = bufferH
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      scale = Math.min((fitW > 0 ? fitW : width) / VB_W, (fitH > 0 ? fitH : height) / VB_H)
      offsetX = (width - VB_W * scale) / 2
      offsetY = (height - VB_H * scale) / 2
      dotColor = getComputedStyle(canvas).color || '#ffffff'
    }

    function toArtwork(clientX, clientY) {
      const rect = canvas.getBoundingClientRect()
      const x = (clientX - rect.left) * (width / rect.width)
      const y = (clientY - rect.top) * (height / rect.height)
      return { x: (x - offsetX) / scale, y: (y - offsetY) / scale }
    }

    function onMove(event) {
      const point = toArtwork(event.clientX, event.clientY)
      mouseX = point.x
      mouseY = point.y
      mouseActive = true
    }

    function onLeave() {
      mouseActive = false
    }

    function phantomCursor(time) {
      return {
        x: VB_W * 0.5 + Math.sin(time * 0.13) * VB_W * 0.26 + Math.sin(time * 0.05) * VB_W * 0.1,
        y: VB_H * 0.5 + Math.cos(time * 0.11) * VB_H * 0.24 + Math.cos(time * 0.07) * VB_H * 0.14,
      }
    }

    function drawFrame(time, stepEase) {
      const cursor = mouseActive
        ? { x: mouseX, y: mouseY }
        : reducedMotion
          ? null
          : phantomCursor(time)

      bucketCount.fill(0)
      ctx.clearRect(0, 0, width, height)

      for (let p = 0; p < POINT_COUNT; p += 1) {
        let targetX = 0
        let targetY = 0
        let boost = 0
        if (cursor) {
          const dx = hx[p] - cursor.x
          const dy = hy[p] - cursor.y
          const dist = Math.hypot(dx, dy)
          if (dist < pushRadius && dist > 0.0001) {
            const force = (pushRadius - dist) / pushRadius
            targetX = (dx / dist) * force * pushStrength
            targetY = (dy / dist) * force * pushStrength
            boost = force
          }
        }
        if (idleWaveAmp) {
          const wave = Math.sin(time * waveFreq[p] + wavePhase[p]) * idleWaveAmp
          targetX += wave
          targetY += wave * 0.6
        }

        ox[p] += (targetX - ox[p]) * stepEase
        oy[p] += (targetY - oy[p]) * stepEase

        const x = offsetX + (hx[p] + ox[p]) * scale
        const y = offsetY + (hy[p] + oy[p]) * scale
        const radius = Math.max(0.35, pr[p] * scale)
        if (x + radius < 0 || x - radius > width || y + radius < 0 || y - radius > height) continue

        let alpha = pa[p] + (1 - pa[p]) * boost * 0.85
        if (alpha <= 0) continue
        if (alpha > 1) alpha = 1
        const bucket = Math.min(BUCKETS - 1, Math.floor(alpha * BUCKETS))
        const index = bucketCount[bucket]
        bucketX[bucket][index] = x
        bucketY[bucket][index] = y
        bucketR[bucket][index] = radius
        bucketCount[bucket] = index + 1
      }

      ctx.fillStyle = dotColor
      for (let bucket = 0; bucket < BUCKETS; bucket += 1) {
        const count = bucketCount[bucket]
        if (!count) continue
        ctx.globalAlpha = bucket === BUCKETS - 1 ? 1 : (bucket + 0.5) / BUCKETS
        ctx.beginPath()
        const xs = bucketX[bucket]
        const ys = bucketY[bucket]
        const rs = bucketR[bucket]
        for (let i = 0; i < count; i += 1) {
          ctx.moveTo(xs[i] + rs[i], ys[i])
          ctx.arc(xs[i], ys[i], rs[i], 0, Math.PI * 2)
        }
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    function loop(timestamp) {
      if (!onScreen) {
        looping = false
        return
      }
      const elapsed = lastStamp ? timestamp - lastStamp : 1000 / 30
      if (!mouseActive && elapsed < 1000 / 30 - 1) {
        frame = window.requestAnimationFrame(loop)
        return
      }
      const steps = Math.min(3, Math.max(1, elapsed / 16.67))
      drawFrame(timestamp * 0.001, 1 - (1 - ease) ** steps)
      lastStamp = timestamp
      frame = window.requestAnimationFrame(loop)
    }

    function start() {
      if (reducedMotion || looping || !activeRef.current) return
      onScreen = true
      looping = true
      frame = window.requestAnimationFrame(loop)
    }

    function pause() {
      onScreen = false
      lastStamp = 0
      looping = false
      window.cancelAnimationFrame(frame)
    }

    function show() {
      if (!activeRef.current) return
      resize()
      if (reducedMotion) {
        drawFrame(0, ease)
        return
      }
      start()
    }

    const observer = new ResizeObserver(() => {
      resize()
      if (reducedMotion && activeRef.current) drawFrame(0, ease)
    })
    observer.observe(canvas)
    const hitTarget = canvas.parentElement ?? canvas
    hitTarget.addEventListener('pointermove', onMove)
    hitTarget.addEventListener('pointerleave', onLeave)
    apiRef.current = { show, pause }
    resize()
    show()

    return () => {
      window.cancelAnimationFrame(frame)
      apiRef.current = null
      observer.disconnect()
      hitTarget.removeEventListener('pointermove', onMove)
      hitTarget.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  useEffect(() => {
    activeRef.current = active
    const api = apiRef.current
    if (!api) return
    if (active) api.show()
    else api.pause()
  }, [active])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
