import { useState } from 'react'
import { BackgroundEffects, DiamondGlow, GradientOrb } from './BackgroundEffects.jsx'
import StippleFlower from './StippleFlower.jsx'
import './Hero.css'

function Petal({ src, place, name, falling = false, shown = false }) {
  const [hidden, setHidden] = useState(false)

  if (hidden) return null

  const className = [
    'hero__art-item petal',
    place,
    name,
    falling ? 'is-falling' : '',
    shown ? 'is-in' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={className}>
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

const NO_PETALS = new Set()

export default function Hero({
  waiting = false,
  sequenced = false,
  revealed = { flora: false, hand: false, copy: false },
  falling = NO_PETALS,
}) {
  const className = ['hero', waiting ? 'hero--waiting' : '', sequenced ? 'hero--sequenced' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <section className={className} id="top" data-tone="dark">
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
        <div className={revealed.copy ? 'hero__copy is-in' : 'hero__copy'}>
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
            falling={falling.has('petal-small')}
            shown={revealed.flora}
          />
          <Petal
            src={new URL('../assets/hero/petal-upper.png', import.meta.url).href}
            place="hero__petal-upper"
            name="petal-upper"
            falling={falling.has('petal-upper')}
          />
          <Petal
            src={new URL('../assets/hero/petal-lower.png', import.meta.url).href}
            place="hero__petal-lower"
            name="petal-lower"
            falling={falling.has('petal-lower')}
            shown={revealed.flora}
          />
          <Petal
            src={new URL('../assets/hero/petal-large.png', import.meta.url).href}
            place="hero__petal-large"
            name="petal-large"
            falling={falling.has('petal-large')}
            shown={revealed.flora}
          />
          <div className={revealed.flora ? 'hero__art-item hero__second-flower is-in' : 'hero__art-item hero__second-flower'}>
            <img
              className="hero__second-flower-sway"
              src={new URL('../assets/hero/second-flower.png', import.meta.url).href}
              alt=""
            />
          </div>
          <div className={revealed.flora ? 'hero__art-item hero__flower is-in' : 'hero__art-item hero__flower'}>
            <StippleFlower paused={waiting} />
          </div>
          <Petal
            src={new URL('../assets/hero/petal-tiny.png', import.meta.url).href}
            place="hero__petal-tiny"
            name="petal-tiny"
            falling={falling.has('petal-tiny')}
            shown={revealed.flora}
          />
          <HeroArt
            src={new URL('../assets/hero/hand.png', import.meta.url).href}
            className={revealed.hand ? 'hero__hand is-in' : 'hero__hand'}
            sway={false}
          />
        </div>
      </div>
    </section>
  )
}
