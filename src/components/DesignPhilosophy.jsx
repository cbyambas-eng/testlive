import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { useReveal } from './Reveal.jsx'
import './DesignPhilosophy.css'

const StippleDrift = lazy(() => import('./StippleDrift.jsx'))

export default function DesignPhilosophy() {
  const reveal = useReveal()
  const sectionRef = useRef(null)
  const [mounted, setMounted] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const seen = { here: false, next: false }
    const publish = () => {
      const on = seen.here && !seen.next
      setActive(on)
      if (on) setMounted(true)
    }

    // The point data stays in its own chunk. Fetch it after the first scroll, not with the hero.
    const warm = () => {
      import('./StippleDrift.jsx')
    }
    const onScroll = () => {
      if (window.scrollY > 24) warm()
    }

    const here = new IntersectionObserver(([entry]) => {
      seen.here = entry.intersectionRatio >= 0.08
      publish()
    }, { threshold: [0, 0.08, 0.2] })

    // The next section owns the screen once it reaches the upper half, so the drift stops there.
    const nextSection = document.getElementById('about')
    const next = new IntersectionObserver(([entry]) => {
      seen.next = entry.isIntersecting
      publish()
    }, { rootMargin: '0px 0px -55% 0px', threshold: 0 })

    here.observe(section)
    if (nextSection) next.observe(nextSection)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => {
      here.disconnect()
      next.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="philosophy"
      id="philosophy"
      data-tone="dark"
      aria-labelledby="philosophy-title"
    >
      <div className="philosophy__stage">
        <div className="philosophy__art">
          {mounted ? (
            <Suspense fallback={null}>
              <StippleDrift active={active} />
            </Suspense>
          ) : null}
        </div>
        <div ref={reveal.ref} className={`philosophy__copy ${reveal.className}`}>
          <h2 className="philosophy__kicker reveal__line" id="philosophy-title" style={{ '--line': 0 }}>
            ai reshapes my design approach
          </h2>
          <p className="philosophy__line reveal__line" style={{ '--line': 1 }}>
            building a product is a loop of imagining, judging, revising and approving.
          </p>
          <p className="philosophy__line reveal__line" style={{ '--line': 2 }}>
            AI tools can only make the building process faster, but in the end your taste and experience can prompt a great experience.
          </p>
        </div>
      </div>
    </section>
  )
}
