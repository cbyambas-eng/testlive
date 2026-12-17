import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import PetalLayer from './components/PetalLayer.jsx'
import SelectedWork from './components/SelectedWork.jsx'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const reduced = prefersReducedMotion()
  const [presence, setPresence] = useState(reduced ? 'shown' : 'held')
  const [petals, setPetals] = useState([])

  function releasePetals(next) {
    const incoming = Array.isArray(next) ? next : [next]
    setPetals((current) => {
      const ids = new Set(current.map((petal) => petal.id))
      const added = incoming.filter((petal) => petal.id && petal.src && !ids.has(petal.id))
      if (!added.length) return current
      return [...current, ...added]
    })
  }

  return (
    <>
      <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
      <Header presence={presence} />
      <Hero
        reduced={reduced}
        onArrive={() => setPresence('in')}
        onSkip={() => setPresence('shown')}
        onReleasePetal={reduced ? undefined : releasePetals}
      />
      <div className="page-canvas">
        <SelectedWork />
      </div>
      {reduced ? null : <PetalLayer petals={petals} />}
    </>
  )
}
