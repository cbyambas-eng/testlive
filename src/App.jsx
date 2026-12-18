import { useState } from 'react'
import { BackgroundEffects } from './components/BackgroundEffects.jsx'
import DesignPhilosophy from './components/DesignPhilosophy.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import MakersFriends from './components/MakersFriends.jsx'
import PetalLayer from './components/PetalLayer.jsx'
import SelectedWork from './components/SelectedWork.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const reduced = prefersReducedMotion()
  const [presence, setPresence] = useState(reduced ? 'shown' : 'held')
  const [petalsOn, setPetalsOn] = useState(false)

  return (
    <>
      <SmoothScroll />
      <div className="page">
        <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
        <Header presence={presence} />
        <Hero
          reduced={reduced}
          onArrive={() => setPresence('in')}
          onSkip={() => setPresence('shown')}
          onReady={reduced ? undefined : () => setPetalsOn(true)}
        />
        <div className="page-canvas">
          <div className="page-canvas__noise" aria-hidden="true">
            <BackgroundEffects />
          </div>
          <DesignPhilosophy />
          <SelectedWork />
          <MakersFriends />
        </div>
        {reduced ? null : <PetalLayer active={petalsOn} />}
      </div>
    </>
  )
}
