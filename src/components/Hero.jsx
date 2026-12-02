import { useEffect, useState } from 'react'
import { BackgroundEffects, GradientOrb } from './BackgroundEffects.jsx'
import Header from './Header.jsx'
import StippleFlower from './StippleFlower.jsx'
import { CROP, POINT_COUNT, POINTS_B64, VB_H, VB_W } from './flower2StipplePoints.js'
import './Hero.css'

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  return reduced
}

function randomLeft() {
  return `${Math.round(4 + Math.random() * 78)}%`
}

function FallingPetal({ src, className, delay, reduced }) {
  const [hidden, setHidden] = useState(false)
  const [left, setLeft] = useState(randomLeft)

  if (hidden) return null

  if (reduced) {
    return (
      <div className={`hero__art-item ${className}`}>
        <img src={src} alt="" onError={() => setHidden(true)} />
      </div>
    )
  }

  return (
    <div className={`hero__art-item ${className}`} style={{ top: 0, left, '--fall-delay': delay }}>
      <img
        className="sway-fall"
        src={src}
        alt=""
        onError={() => setHidden(true)}
        onAnimationIteration={(event) => {
          const next = randomLeft()
          event.currentTarget.parentElement.style.left = next
          setLeft(next)
        }}
      />
    </div>
  )
}

function HeroArt({ src, className, style, sway = true }) {
  const [hidden, setHidden] = useState(false)

  if (hidden) return null

  return (
    <div className={`hero__art-item ${className}`} style={style}>
      <img
        className={sway ? 'hero__sway' : undefined}
        src={src}
        alt=""
        onError={() => setHidden(true)}
      />
    </div>
  )
}

const petals = [
  {
    src: new URL('../assets/hero/petal-small.png', import.meta.url).href,
    className: 'hero__petal-small',
    delay: '0s',
  },
  {
    src: new URL('../assets/hero/petal-upper.png', import.meta.url).href,
    className: 'hero__petal-upper',
    delay: '3s',
  },
  {
    src: new URL('../assets/hero/petal-lower.png', import.meta.url).href,
    className: 'hero__petal-lower',
    delay: '1.5s',
  },
  {
    src: new URL('../assets/hero/petal-large.png', import.meta.url).href,
    className: 'hero__petal-large',
    delay: '6s',
  },
  {
    src: new URL('../assets/hero/petal-tiny.png', import.meta.url).href,
    className: 'hero__petal-tiny',
    delay: '9s',
  },
]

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
  {
    width: '22.35%',
    height: '33.71%',
    top: '9.91%',
    left: '83.47%',
    gradient: 'var(--gradient-glow)',
  },
  {
    width: '13.76%',
    height: '20.73%',
    top: '32.00%',
    left: '50.00%',
    gradient: 'var(--gradient-glow)',
  },
]

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section className="hero" id="top">
      <div className="hero__backdrop" aria-hidden="true">
        <BackgroundEffects />
        {orbs.map((orb) => (
          <GradientOrb key={`${orb.left}-${orb.top}`} {...orb} />
        ))}
      </div>
      <div className="hero__stage">
        <GradientOrb
          width="20%"
          height="22%"
          top="73%"
          left="70%"
          gradient="var(--gradient-orb-3)"
        />
        <Header />
        <div className="hero__copy">
          <div className="hero__intro">
            <p className="hero__line">
              <span>9 years of building 0 → 1</span>
              <span className="hero__dot" aria-hidden="true" />
              <span>NYC</span>
            </p>
            <h1 className="hero__title">
              Senior Product
              <br />
              Designer
            </h1>
          </div>
          <p className="hero__line">
            <span>Fintech</span>
            <span className="hero__dot" aria-hidden="true" />
            <span>Internal tools</span>
            <span className="hero__dot" aria-hidden="true" />
            <span>Startups</span>
          </p>
        </div>
        <div className="hero__art">
          {petals.map((petal) => (
            <FallingPetal key={petal.className} {...petal} reduced={reducedMotion} />
          ))}
          <HeroArt
            src={new URL('../assets/hero/leaf.png', import.meta.url).href}
            className="hero__leaf"
            style={{ '--sway-dur': '9.6s', '--sway-delay': '-5s', '--sway-x': '5px', '--sway-y': '-6px', '--sway-a': '-2deg', '--sway-b': '2.5deg' }}
          />
          <div className="hero__art-item hero__flower">
            <StippleFlower />
          </div>
          <div className="hero__art-item hero__hand-flower">
            <StippleFlower
              pointCount={POINT_COUNT}
              pointsB64={POINTS_B64}
              viewWidth={VB_W}
              viewHeight={VB_H}
              crop={CROP}
              mirror
              className="hero__hand-flower-canvas"
            />
          </div>
          <HeroArt
            src={new URL('../assets/hero/hand.png', import.meta.url).href}
            className="hero__hand"
            sway={false}
          />
        </div>
      </div>
    </section>
  )
}
