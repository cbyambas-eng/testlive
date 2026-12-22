import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { setLenis } from '../scroll.js'

function seconds(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const value = Number.parseFloat(raw)
  return Number.isFinite(value) ? value : fallback
}

export default function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis

    const stop = () => {
      lenis?.destroy()
      lenis = undefined
      setLenis(undefined)
    }

    const start = () => {
      if (media.matches || lenis) return
      const duration = seconds('--motion-lenis', 1.1)
      lenis = new Lenis({
        autoRaf: true,
        duration,
        easing: (t) => 1 - (1 - t) ** 3,
        anchors: { duration },
        smoothWheel: true,
      })
      setLenis(lenis)
    }

    const onChange = () => {
      if (media.matches) stop()
      else start()
    }

    start()
    media.addEventListener('change', onChange)
    return () => {
      media.removeEventListener('change', onChange)
      stop()
    }
  }, [])

  return null
}
