import { useEffect, useRef, useState } from 'react'
import { BackgroundEffects, DiamondGlow, GradientOrb } from './BackgroundEffects.jsx'
import StippleFlower from './StippleFlower.jsx'
import './Hero.css'

const TITLE = 'hi, i am chuka'

function cssMs(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const value = Number.parseFloat(raw)
  if (!Number.isFinite(value)) return fallback
  return raw.endsWith('ms') ? value : value * 1000
}

function Petal({ src, place, name }) {
  const [hidden, setHidden] = useState(false)

  if (hidden) return null

  return (
    <div className={`hero__art-item petal ${place} ${name}`}>
      <div className="petal-fall">
        <div className="petal-swing">
          <img src={src} alt="" onError={() => setHidden(true)} />
        </div>
      </div>
    </div>
  )
}

function HeroArt({ src, className }) {
  const [hidden, setHidden] = useState(false)

  if (hidden) return null

  return (
    <div className={`hero__art-item ${className}`}>
      <img src={src} alt="" onError={() => setHidden(true)} />
    </div>
  )
}

const orbs = [
  {
    width: '39.02%',
    height: '32.69%',
    top: '79.16%',
    left: '-5.42%',
    gradient: 'var(--gradient-orb-2)',
  },
  {
    width: '39.02%',
    height: '32.69%',
    top: '48.06%',
    left: '35.98%',
    gradient: 'var(--gradient-orb-2)',
  },
  {
    width: '22.42%',
    height: '35.19%',
    top: '66.40%',
    left: '85.19%',
    gradient: 'var(--gradient-orb-4)',
  },
  {
    width: '45.77%',
    height: '55.58%',
    top: '55.01%',
    left: '-9.92%',
    gradient: 'var(--gradient-orb-1)',
  },
]

const diamonds = [
  { width: '22.354%', height: '33.713%', top: '9.909%', left: '83.466%', phase: 0 },
  { width: '22.354%', height: '33.713%', top: '7.062%', left: '20.437%', phase: 7 },
  { width: '13.757%', height: '20.729%', top: '32.005%', left: '50%', phase: 2 },
  { width: '8.995%', height: '13.554%', top: '20.273%', left: '43.452%', phase: 5 },
  { width: '8.995%', height: '13.554%', top: '9.226%', left: '49.537%', phase: 8 },
  { width: '8.995%', height: '13.554%', top: '34.510%', left: '87.302%', phase: 4 },
  { width: '8.995%', height: '13.554%', top: '8.428%', left: '19.114%', phase: 3 },
  { width: '13.757%', height: '20.729%', top: '9.909%', left: '58.862%', phase: 6 },
  { width: '13.757%', height: '20.729%', top: '24.829%', left: '-2.579%', phase: 1 },
]

export default function Hero({ reduced = false, onArrive, onSkip }) {
  const [typed, setTyped] = useState(reduced ? TITLE : '')
  const [caret, setCaret] = useState(false)
  const [caretDone, setCaretDone] = useState(false)
  const [copyIn, setCopyIn] = useState(reduced)
  const [settled, setSettled] = useState(reduced)
  const onArriveRef = useRef(onArrive)
  const onSkipRef = useRef(onSkip)

  useEffect(() => {
    onArriveRef.current = onArrive
    onSkipRef.current = onSkip
  })

  useEffect(() => {
    if (reduced) return undefined

    let stopped = false
    const timers = []
    const later = (ms, fn) => {
      const id = window.setTimeout(() => {
        if (!stopped) fn()
      }, ms)
      timers.push(id)
    }

    const delay = cssMs('--motion-type-delay', 1600)
    const step = cssMs('--motion-type-step', 80)

    later(delay, () => {
      let count = 0
      const tick = () => {
        if (stopped) return
        count += 1
        setTyped(TITLE.slice(0, count))
        setCaret(true)
        if (count < TITLE.length) {
          later(step, tick)
          return
        }
        setCaretDone(true)
        const hold = cssMs('--motion-copy-hold', 600)
        later(hold, () => {
          setCopyIn(true)
          onArriveRef.current?.()
          const tail = Math.max(
            cssMs('--motion-copy-stagger', 150) + cssMs('--motion-copy-duration', 600),
            cssMs('--motion-caret-duration', 900) - hold,
          )
          later(tail, () => {
            stopped = true
            setSettled(true)
          })
        })
      }
      tick()
    })

    function finish(event) {
      if (event && event.isTrusted === false) return
      if (stopped) return
      stopped = true
      timers.forEach((id) => window.clearTimeout(id))
      setTyped(TITLE)
      setCaret(false)
      setCaretDone(false)
      setCopyIn(true)
      setSettled(true)
      onSkipRef.current?.()
    }

    function onScroll() {
      if (window.scrollY > 1) finish()
    }

    window.addEventListener('keydown', finish)
    window.addEventListener('pointerdown', finish)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('wheel', finish, { passive: true })
    window.addEventListener('touchmove', finish, { passive: true })

    return () => {
      stopped = true
      timers.forEach((id) => window.clearTimeout(id))
      window.removeEventListener('keydown', finish)
      window.removeEventListener('pointerdown', finish)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', finish)
      window.removeEventListener('touchmove', finish)
    }
  }, [reduced])

  const mode = reduced ? 'hero--reduced' : settled ? 'hero--settled' : 'hero--play'
  const copyClass = copyIn ? 'is-in' : ''

  return (
    <section className={`hero ${mode}`} id="top" data-tone="dark">
      <div className="hero__backdrop" aria-hidden="true">
        <BackgroundEffects />
        {orbs.map((orb) => (
          <GradientOrb key={`${orb.left}-${orb.top}`} {...orb} />
        ))}
      </div>
      <div className="hero__stage">
        {diamonds.map((diamond) => (
          <DiamondGlow key={`${diamond.left}-${diamond.top}`} {...diamond} twinkle />
        ))}
        <GradientOrb
          width="20%"
          height="22%"
          top="73%"
          left="70%"
          gradient="var(--gradient-orb-3)"
        />
        <div className="hero__copy">
          <p className={`hero__eyebrow ${copyClass}`}>new york</p>
          <h1 className="hero__title" aria-label={TITLE}>
            <span className="hero__title-sizer" aria-hidden="true">{TITLE}</span>
            <span className="hero__title-typed" aria-hidden="true">
              {typed}
              {caret ? (
                <span className={caretDone ? 'hero__caret is-done' : 'hero__caret'} aria-hidden="true" />
              ) : null}
            </span>
          </h1>
          <p className={`hero__body ${copyClass}`}>
            previously sr. product designer at{' '}
            <a className="hero__link" href="#wells-fargo">Wells Fargo</a>
            {' '}
            and before that at VMware. when i{'\u2019'}m OOO, catch me making things.
          </p>
        </div>
        <div className="hero__art">
          <Petal
            src={new URL('../assets/hero/petal-small.png', import.meta.url).href}
            place="hero__petal-small"
            name="petal-small"
          />
          <Petal
            src={new URL('../assets/hero/petal-upper.png', import.meta.url).href}
            place="hero__petal-upper"
            name="petal-upper"
          />
          <Petal
            src={new URL('../assets/hero/petal-lower.png', import.meta.url).href}
            place="hero__petal-lower"
            name="petal-lower"
          />
          <Petal
            src={new URL('../assets/hero/petal-large.png', import.meta.url).href}
            place="hero__petal-large"
            name="petal-large"
          />
          <div className="hero__art-item hero__flower">
            <StippleFlower />
          </div>
          <Petal
            src={new URL('../assets/hero/petal-tiny.png', import.meta.url).href}
            place="hero__petal-tiny"
            name="petal-tiny"
          />
          <HeroArt
            src={new URL('../assets/hero/hand.png', import.meta.url).href}
            className="hero__hand"
          />
        </div>
      </div>
    </section>
  )
}
