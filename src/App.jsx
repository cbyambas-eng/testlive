import { useState } from 'react'
import leftHand from './assets/beads/left-hand.png'
import rightHand from './assets/beads/right-hand.png'
import { BackgroundEffects } from './components/BackgroundEffects.jsx'
import BeadToy from './components/BeadToy.jsx'
import DesignPhilosophy from './components/DesignPhilosophy.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import MakersFriends from './components/MakersFriends.jsx'
import PetalLayer from './components/PetalLayer.jsx'
import Reach from './components/Reach.jsx'
import SelectedWork from './components/SelectedWork.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'

/* tip is where the thread hooks over the finger, in the photo's own pixels; radius is about half the finger's width */
const HANDS = [
  { src: leftHand, width: 462, height: 276, tip: [283, 200], radius: 11 },
  { src: rightHand, width: 456, height: 276, tip: [128, 179], radius: 10 },
]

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
          <BeadToy hands={HANDS} />
          <Reach />
        </div>
        {reduced ? null : <PetalLayer active={petalsOn} />}
      </div>
    </>
  )
}
