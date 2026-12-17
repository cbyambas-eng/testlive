import { useEffect, useRef, useState } from 'react'
import './Reveal.css'

export function useReveal() {
  const ref = useRef(null)
  const [shown, setShown] = useState(() => (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ))

  useEffect(() => {
    if (shown) return undefined
    const node = ref.current
    if (!node) return undefined
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShown(true)
      observer.disconnect()
    }, { threshold: 0.28 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [shown])

  return {
    ref,
    className: shown ? 'reveal is-in' : 'reveal',
  }
}
