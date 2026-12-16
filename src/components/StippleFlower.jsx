import { useEffect, useRef } from 'react'
import { POINT_COUNT, POINTS_B64, VB_H, VB_W } from './stipplePoints.js'

export default function StippleFlower({
  pointCount = POINT_COUNT,
  pointsB64 = POINTS_B64,
  viewWidth = VB_W,
  viewHeight = VB_H,
  crop = null,
  mirror = false,
  className = 'hero__flower-canvas',
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const raw = atob(pointsB64)
    const bytes = new Uint8Array(raw.length)
    for (let i = 0; i < raw.length; i += 1) bytes[i] = raw.charCodeAt(i)
    const view = new DataView(bytes.buffer)

    const hx = new Float32Array(pointCount)
    const hy = new Float32Array(pointCount)
    const pr = new Float32Array(pointCount)
    const pa = new Float32Array(pointCount)
    const ox = new Float32Array(pointCount)
    const oy = new Float32Array(pointCount)
    const wavePhase = new Float32Array(pointCount)
    const waveFreq = new Float32Array(pointCount)

    let maxRadius = 0
    for (let p = 0; p < pointCount; p += 1) {
      const off = p * 6
      hx[p] = view.getUint16(off, true) / 8
      hy[p] = view.getUint16(off + 2, true) / 8
      pr[p] = view.getUint8(off + 4) / 200
      if (pr[p] > maxRadius) maxRadius = pr[p]
      pa[p] = view.getUint8(off + 5) / 255
      wavePhase[p] = Math.random() * Math.PI * 2
      waveFreq[p] = 0.5 + Math.random() * 0.6
    }

    const pushRadius = Math.min(viewWidth, viewHeight) * 0.16
    const pushStrength = pushRadius * 0.4
    const ease = 0.15
    const idleWaveReach = 1.1
    const idleWaveAmp = reducedMotion ? 0 : idleWaveReach
    const maxDotSize = maxRadius * 2

    const buckets = 8
    const bucketX = Array.from({ length: buckets }, () => new Float32Array(pointCount))
    const bucketY = Array.from({ length: buckets }, () => new Float32Array(pointCount))
    const bucketSize = Array.from({ length: buckets }, () => new Float32Array(pointCount))
    const bucketCount = new Int32Array(buckets)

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
    let onScreen = true
    let lastStamp = 0
    let visX0 = 0
    let visY0 = 0
    let visX1 = 0
    let visY1 = 0

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const boxW = crop ? crop.w : viewWidth
      const boxH = crop ? crop.h : viewHeight
      const boxX = crop ? crop.x : 0
      const boxY = crop ? crop.y : 0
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
          const slotScale = Math.min(fitW / boxW, fitH / boxH)
          // Full push, idle drift, and the largest square, in CSS pixels.
          // Ceil so that square still lands inside the canvas. The slot is not resized.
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
      scale = Math.min((fitW > 0 ? fitW : width) / boxW, (fitH > 0 ? fitH : height) / boxH)
      offsetX = (width - boxW * scale) / 2 - boxX * scale
      offsetY = (height - boxH * scale) / 2 - boxY * scale
      visX0 = 0
      visY0 = 0
      visX1 = width
      visY1 = height
    }

    function toArtwork(clientX, clientY) {
      const rect = canvas.getBoundingClientRect()
      let x = (clientX - rect.left) * (width / rect.width)
      const y = (clientY - rect.top) * (height / rect.height)
      if (mirror) x = width - x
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
      const originX = crop ? crop.x : 0
      const originY = crop ? crop.y : 0
      const spanW = crop ? crop.w : viewWidth
      const spanH = crop ? crop.h : viewHeight
      return {
        x: originX + spanW * 0.5 + Math.sin(time * 0.13) * spanW * 0.26 + Math.sin(time * 0.05) * spanW * 0.1,
        y: originY + spanH * 0.5 + Math.cos(time * 0.11) * spanH * 0.24 + Math.cos(time * 0.07) * spanH * 0.14,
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

      for (let p = 0; p < pointCount; p += 1) {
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

        const rawX = offsetX + (hx[p] + ox[p]) * scale
        const x = mirror ? width - rawX : rawX
        const y = offsetY + (hy[p] + oy[p]) * scale
        const radius = Math.max(0.35, pr[p] * scale)
        const size = radius * 2
        const left = x - radius
        const top = y - radius
        if (left + size < visX0 || left > visX1 || top + size < visY0 || top > visY1) continue

        let alpha = pa[p] + (1 - pa[p]) * boost * 0.85
        if (alpha <= 0) continue
        if (alpha > 1) alpha = 1
        const bucket = Math.min(buckets - 1, Math.floor(alpha * buckets))
        const index = bucketCount[bucket]
        bucketX[bucket][index] = left
        bucketY[bucket][index] = top
        bucketSize[bucket][index] = size
        bucketCount[bucket] = index + 1
      }

      ctx.fillStyle = '#ffffff'
      for (let bucket = 0; bucket < buckets; bucket += 1) {
        const count = bucketCount[bucket]
        if (!count) continue
        ctx.globalAlpha = bucket === buckets - 1 ? 1 : (bucket + 0.5) / buckets
        ctx.beginPath()
        const xs = bucketX[bucket]
        const ys = bucketY[bucket]
        const sizes = bucketSize[bucket]
        for (let i = 0; i < count; i += 1) ctx.rect(xs[i], ys[i], sizes[i], sizes[i])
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
      if (reducedMotion || looping || !onScreen) return
      looping = true
      frame = window.requestAnimationFrame(loop)
    }

    function pause() {
      onScreen = false
      lastStamp = 0
      looping = false
      window.cancelAnimationFrame(frame)
    }

    const observer = new ResizeObserver(() => {
      resize()
      if (reducedMotion) drawFrame(0, ease)
    })
    observer.observe(canvas)
    const visibility = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        onScreen = true
        start()
      } else {
        pause()
      }
    })
    visibility.observe(canvas)
    const hitTarget = canvas.parentElement ?? canvas
    hitTarget.addEventListener('mousemove', onMove)
    hitTarget.addEventListener('mouseleave', onLeave)
    resize()

    if (reducedMotion) {
      drawFrame(0, ease)
    } else {
      start()
    }

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      visibility.disconnect()
      hitTarget.removeEventListener('mousemove', onMove)
      hitTarget.removeEventListener('mouseleave', onLeave)
    }
  }, [crop, mirror, pointCount, pointsB64, viewHeight, viewWidth])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
