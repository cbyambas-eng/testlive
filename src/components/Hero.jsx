import { useState } from 'react'
import { BackgroundEffects, DiamondGlow, GradientOrb } from './BackgroundEffects.jsx'
import Header from './Header.jsx'
import StippleFlower from './StippleFlower.jsx'
import './Hero.css'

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

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__backdrop" aria-hidden="true">
        <BackgroundEffects />
        {orbs.map((orb) => (
          <GradientOrb key={`${orb.left}-${orb.top}`} {...orb} />
        ))}
      </div>
      <div className="hero__stage">
        <DiamondGlow twinkle width="22.354%" height="33.713%" top="9.909%" left="83.466%" />
        <DiamondGlow twinkle width="13.757%" height="20.729%" top="32.005%" left="50%" />
        <DiamondGlow twinkle width="13.228%" height="20.046%" top="15.034%" left="24.471%" />
        <DiamondGlow twinkle width="13.228%" height="20.046%" top="46.924%" left="48.082%" />
        <DiamondGlow twinkle width="12.566%" height="18.907%" top="7.631%" left="33.399%" />
        <DiamondGlow twinkle width="12.566%" height="18.907%" top="72.551%" left="20.172%" />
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
          <div className="hero__art-item hero__second-flower">
            <img
              className="hero__second-flower-sway"
              src={new URL('../assets/hero/second-flower.png', import.meta.url).href}
              alt=""
            />
          </div>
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
            sway={false}
          />
        </div>
      </div>
    </section>
  )
}
