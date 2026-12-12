import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SelectedWork from './components/SelectedWork.jsx'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const reduced = prefersReducedMotion()
  const [presence, setPresence] = useState(reduced ? 'shown' : 'held')

  return (
    <>
      <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
      <Header presence={presence} />
      <Hero
        reduced={reduced}
        onArrive={() => setPresence('in')}
        onSkip={() => setPresence('shown')}
      />
      <SelectedWork />
    </>
  )
}
