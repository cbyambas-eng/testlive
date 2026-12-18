import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { DiamondGlow } from './BackgroundEffects.jsx'
import { useReveal } from './Reveal.jsx'
import './DesignPhilosophy.css'

const StippleDrift = lazy(() => import('./StippleDrift.jsx'))

// Glows along the top of the philosophy band, sized on the 1512 × 837 stage.
const diamonds = [
  { width: '22.354%', height: '35.365%', top: '0.12%', left: '20.437%', phase: 0 },
  { width: '22.354%', height: '35.365%', top: '0.12%', left: '79.497%', phase: 7 },
  { width: '22.354%', height: '35.365%', top: '8.721%', left: '59.722%', phase: 2 },
  { width: '8.995%', height: '14.217%', top: '2.389%', left: '49.537%', phase: 5 },
  { width: '8.995%', height: '14.217%', top: '21.147%', left: '37.897%', phase: 4 },
  { width: '8.995%', height: '14.217%', top: '14.098%', left: '78.042%', phase: 8 },
  { width: '13.757%', height: '21.744%', top: '18.757%', left: '-2.579%', phase: 1 },
  { width: '8.995%', height: '14.217%', top: '78%', left: '4%', phase: 3 },
  { width: '13.757%', height: '21.744%', top: '80%', left: '90%', phase: 9 },
]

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
      aria-label="Design philosophy"
    >
      <div className="philosophy__stage">
        <div className="philosophy__diamonds" aria-hidden="true">
          {diamonds.map((diamond) => (
            <DiamondGlow key={`${diamond.left}-${diamond.top}`} {...diamond} twinkle />
          ))}
        </div>
        <div className="philosophy__row">
          <div className="philosophy__art">
            {mounted ? (
              <Suspense fallback={null}>
                <StippleDrift active={active} />
              </Suspense>
            ) : null}
          </div>
          <div ref={reveal.ref} className={`philosophy__copy ${reveal.className}`}>
            <h2 className="philosophy__line reveal__line" id="philosophy-title" style={{ '--line': 0 }}>
              building a product is a loop of imagining, judging, revising & approving.
            </h2>
            <p className="philosophy__line reveal__line" style={{ '--line': 1 }}>
              AI tools can only make the building process faster, but in the end your taste & experience can prompt a great experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
