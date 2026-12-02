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

    for (let p = 0; p < pointCount; p += 1) {
      const off = p * 6
      hx[p] = view.getUint16(off, true) / 8
      hy[p] = view.getUint16(off + 2, true) / 8
      pr[p] = view.getUint8(off + 4) / 200
      pa[p] = view.getUint8(off + 5) / 255
      wavePhase[p] = Math.random() * Math.PI * 2
      waveFreq[p] = 0.5 + Math.random() * 0.6
    }

    const pushRadius = Math.min(viewWidth, viewHeight) * 0.16
    const pushStrength = pushRadius * 0.4
    const ease = 0.15
    const idleWaveAmp = reducedMotion ? 0 : 1.1

    let mouseActive = false
    let mouseX = 0
    let mouseY = 0
    let width = 0
    let height = 0
    let scale = 1
    let offsetX = 0
    let offsetY = 0
    let frame = 0

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.offsetWidth || canvas.clientWidth
      height = canvas.offsetHeight || canvas.clientHeight
      canvas.width = Math.max(1, Math.round(width * ratio))
      canvas.height = Math.max(1, Math.round(height * ratio))
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      const boxW = crop ? crop.w : viewWidth
      const boxH = crop ? crop.h : viewHeight
      const boxX = crop ? crop.x : 0
      const boxY = crop ? crop.y : 0
      scale = Math.min(width / boxW, height / boxH)
      offsetX = (width - boxW * scale) / 2 - boxX * scale
      offsetY = (height - boxH * scale) / 2 - boxY * scale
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

    function drawFrame(time) {
      const cursor = mouseActive
        ? { x: mouseX, y: mouseY }
        : reducedMotion
          ? null
          : phantomCursor(time)

      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = '#ffffff'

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

        ox[p] += (targetX - ox[p]) * ease
        oy[p] += (targetY - oy[p]) * ease

        const rawX = offsetX + (hx[p] + ox[p]) * scale
        const x = mirror ? width - rawX : rawX
        const y = offsetY + (hy[p] + oy[p]) * scale
        const radius = Math.max(0.35, pr[p] * scale)
        ctx.globalAlpha = pa[p] + (1 - pa[p]) * boost * 0.85
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    function loop(timestamp) {
      drawFrame(timestamp * 0.001)
      frame = window.requestAnimationFrame(loop)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    canvas.addEventListener('mousemove', onMove)
    canvas.addEventListener('mouseleave', onLeave)
    resize()

    if (reducedMotion) {
      drawFrame(0)
    } else {
      frame = window.requestAnimationFrame(loop)
    }

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('mousemove', onMove)
      canvas.removeEventListener('mouseleave', onLeave)
    }
  }, [crop, mirror, pointCount, pointsB64, viewHeight, viewWidth])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
