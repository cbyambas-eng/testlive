import { useEffect, useState } from 'react'
import leftHand from './assets/beads/left-hand.png'
import rightHand from './assets/beads/right-hand.png'
import { BackgroundEffects } from './components/BackgroundEffects.jsx'
import BeadToy from './components/BeadToy.jsx'
import CaseStudyPage from './components/CaseStudyPage.jsx'
import DesignPhilosophy from './components/DesignPhilosophy.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import MakersFriends from './components/MakersFriends.jsx'
import PetalLayer from './components/PetalLayer.jsx'
import Reach from './components/Reach.jsx'
import SelectedWork from './components/SelectedWork.jsx'
import SmoothScroll from './components/SmoothScroll.jsx'
import { getCaseStudyFromPath } from './data/caseStudies.js'
import { scrollToTarget } from './scroll.js'

/* tip is where the thread hooks over the finger, in the photo's own pixels; radius is about half the finger's width */
const HANDS = [
  { src: leftHand, width: 462, height: 276, tip: [283, 200], radius: 11 },
  { src: rightHand, width: 456, height: 276, tip: [128, 179], radius: 10 },
]

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function readLocation() {
  return {
    path: window.location.pathname.replace(/\/$/, '') || '/',
    hash: window.location.hash,
  }
}

function Home() {
  const reduced = prefersReducedMotion()
  const [presence, setPresence] = useState(reduced ? 'shown' : 'held')
  const [petalsOn, setPetalsOn] = useState(false)

  return (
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
  )
}

export default function App() {
  const [location, setLocation] = useState(readLocation)
  const study = getCaseStudyFromPath(location.path)

  useEffect(() => {
    const sync = () => setLocation(readLocation())
    window.addEventListener('popstate', sync)

    const onClick = (event) => {
      const link = event.target.closest('a')
      if (!link || event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      if (link.target && link.target !== '_self') return

      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin) return

      const nextPath = url.pathname.replace(/\/$/, '') || '/'
      const currentPath = window.location.pathname.replace(/\/$/, '') || '/'
      if (nextPath === currentPath) return

      event.preventDefault()
      window.history.pushState({}, '', `${url.pathname}${url.hash}`)
      sync()
    }

    document.addEventListener('click', onClick)
    return () => {
      window.removeEventListener('popstate', sync)
      document.removeEventListener('click', onClick)
    }
  }, [])

  useEffect(() => {
    document.title = study
      ? `${study.title} — chuka.design`
      : 'chuka.design — Product design'
  }, [study])

  useEffect(() => {
    let frame = 0
    let tries = 0

    const run = () => {
      if (location.hash) {
        const found = scrollToTarget(location.hash.slice(1), { immediate: true })
        if (!found && tries < 12) {
          tries += 1
          frame = window.requestAnimationFrame(run)
        }
        return
      }
      scrollToTarget(null)
    }

    frame = window.requestAnimationFrame(run)
    return () => window.cancelAnimationFrame(frame)
  }, [location.path, location.hash])

  return (
    <>
      <SmoothScroll />
      {study ? <CaseStudyPage study={study} /> : <Home />}
    </>
  )
}
