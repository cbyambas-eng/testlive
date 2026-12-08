import { useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import IntroSequence from './components/IntroSequence.jsx'
import NavTest from './components/NavTest.jsx'
import SelectedWork from './components/SelectedWork.jsx'

const PETAL_ORDER = ['petal-large', 'petal-lower', 'petal-small', 'petal-tiny', 'petal-upper']

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function introRequested(isTestPage) {
  if (isTestPage) return false
  try {
    const forced = new URLSearchParams(window.location.search).get('intro') === '1'
    if (forced) return true
    return sessionStorage.getItem('introSeen') !== '1'
  } catch {
    return true
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem('introSeen', '1')
  } catch {
    /* storage unavailable */
  }
}

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return hash
}

export default function App() {
  const hash = useHash()
  const test = hash === '#nav-test'
  const reduced = useRef(prefersReducedMotion())
  const sequenceTimers = useRef([])
  const [introOn, setIntroOn] = useState(() => introRequested(window.location.hash === '#nav-test'))
  const [heroMode, setHeroMode] = useState(() => (
    introRequested(window.location.hash === '#nav-test') && !prefersReducedMotion() ? 'waiting' : 'live'
  ))
  const [revealed, setRevealed] = useState({ flora: false, hand: false, copy: false })
  const [falling, setFalling] = useState(() => new Set())

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [test])

  useEffect(() => () => {
    sequenceTimers.current.forEach((id) => window.clearTimeout(id))
  }, [])

  function clearSequence() {
    sequenceTimers.current.forEach((id) => window.clearTimeout(id))
    sequenceTimers.current = []
  }

  function reveal(part) {
    setRevealed((current) => ({ ...current, [part]: true }))
  }

  function finishIntro() {
    markIntroSeen()
    clearSequence()
    setIntroOn(false)
    if (reduced.current) {
      setHeroMode('live')
      return
    }
    setHeroMode('sequence')
    setFalling(new Set(['petal-large']))
    PETAL_ORDER.slice(1).forEach((name, index) => {
      const id = window.setTimeout(() => {
        setFalling((current) => new Set(current).add(name))
      }, (index + 1) * 800)
      sequenceTimers.current.push(id)
    })
  }

  function skipIntro() {
    markIntroSeen()
    clearSequence()
    setFalling(new Set())
    setHeroMode('live')
    setIntroOn(false)
  }

  const showIntro = introOn && !test
  const waiting = showIntro && heroMode === 'waiting'

  return (
    <>
      <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
      <Header
        pageKey={test ? 'nav-test' : 'home'}
        held={waiting}
        revealed={revealed.copy}
      />
      {test ? (
        <NavTest />
      ) : (
        <>
          <Hero
            waiting={waiting}
            sequenced={heroMode === 'sequence'}
            revealed={revealed}
            falling={falling}
          />
          <SelectedWork />
        </>
      )}
      {showIntro ? (
        <IntroSequence
          reduced={reduced.current}
          onReveal={reveal}
          onComplete={finishIntro}
          onSkip={skipIntro}
        />
      ) : null}
    </>
  )
}
