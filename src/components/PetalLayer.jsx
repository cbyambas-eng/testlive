import { useEffect, useState } from 'react'
import petal01 from '../assets/petals/petal-01.png'
import petal02 from '../assets/petals/petal-02.png'
import petal03 from '../assets/petals/petal-03.png'
import petal04 from '../assets/petals/petal-04.png'
import petal05 from '../assets/petals/petal-05.png'
import petal06 from '../assets/petals/petal-06.png'
import petal07 from '../assets/petals/petal-07.png'
import petal08 from '../assets/petals/petal-08.png'
import petal09 from '../assets/petals/petal-09.png'
import petal10 from '../assets/petals/petal-10.png'
import petal11 from '../assets/petals/petal-11.png'
import petal12 from '../assets/petals/petal-12.png'
import petal13 from '../assets/petals/petal-13.png'
import './PetalLayer.css'

const IMAGES = [
  { src: petal01, width: 266, height: 160 },
  { src: petal02, width: 228, height: 198 },
  { src: petal03, width: 262, height: 198 },
  { src: petal04, width: 210, height: 136 },
  { src: petal05, width: 122, height: 152 },
  { src: petal06, width: 140, height: 166 },
  { src: petal07, width: 184, height: 166 },
  { src: petal08, width: 242, height: 236 },
  { src: petal09, width: 198, height: 242 },
  { src: petal10, width: 194, height: 136 },
  { src: petal11, width: 202, height: 174 },
  { src: petal12, width: 116, height: 162 },
  { src: petal13, width: 184, height: 212 },
]

function tokenNumber(name, fallback) {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  const value = Number.parseFloat(raw)
  return Number.isFinite(value) ? value : fallback
}

function randomBetween(minName, maxName, minFallback, maxFallback) {
  const min = tokenNumber(minName, minFallback)
  const max = tokenNumber(maxName, maxFallback)
  return min + Math.random() * (max - min)
}

function petalCount() {
  const narrow = window.innerWidth < tokenNumber('--petal-narrow', 760)
  return narrow
    ? tokenNumber('--petal-count-narrow', 8)
    : tokenNumber('--petal-count', 9)
}

function sideRange(side) {
  const view = window.innerWidth
  const min = view * (tokenNumber('--petal-x-min', 5) / 100)
  const max = view * (tokenNumber('--petal-x-max', 95) / 100)
  const leftEnd = view * (tokenNumber('--petal-side-end', 33) / 100)
  const rightStart = view * (tokenNumber('--petal-side-start', 67) / 100)
  if (side === 'left') return [min, Math.max(min, Math.min(leftEnd, max))]
  return [Math.min(max, Math.max(rightStart, min)), max]
}

function pickImage(lastImage, avoid) {
  let index = Math.floor(Math.random() * IMAGES.length)
  let guard = 0
  while ((index === lastImage.current || index === avoid) && guard < IMAGES.length) {
    index = (index + 1) % IMAGES.length
    guard += 1
  }
  lastImage.current = index
  return index
}

function pickX(width, others) {
  const view = window.innerWidth
  const split = view * (tokenNumber('--petal-side-start', 67) / 100)
  let leftCount = 0
  let rightCount = 0
  for (const other of others) {
    if (other.x + other.width / 2 < split) leftCount += 1
    else rightCount += 1
  }
  const prefer = leftCount === rightCount ? 'either' : leftCount < rightCount ? 'left' : 'right'
  const bands = prefer === 'either'
    ? [sideRange('left'), sideRange('right')]
    : [sideRange(prefer)]

  const candidates = []
  for (const [start, end] of bands) {
    const steps = 8
    for (let step = 0; step < steps; step += 1) {
      candidates.push(start + ((end - start) * (step + 0.5)) / steps)
    }
  }

  let bestCenter = candidates[0]
  let bestScore = -1
  for (const center of candidates) {
    let nearest = view
    for (const other of others) {
      nearest = Math.min(nearest, Math.abs(center - (other.x + other.width / 2)))
    }
    if (nearest > bestScore) {
      bestScore = nearest
      bestCenter = center
    }
  }
  return bestCenter - width / 2
}

function motion(width, height) {
  const fall = randomBetween('--petal-fall-min', '--petal-fall-max', 16, 24)
  const sway = randomBetween('--petal-sway-min', '--petal-sway-max', 20, 40)
  const share = tokenNumber('--petal-sway-share', 0.62)
  const tumbleX = randomBetween('--petal-tumble-min', '--petal-tumble-max', 2.4, 3.6)
  const spin = randomBetween('--petal-spin-min', '--petal-spin-max', 5.5, 8.5)
  const swayA = randomBetween('--petal-sway-a-min', '--petal-sway-a-max', 3, 5)
  const swayB = randomBetween('--petal-sway-b-min', '--petal-sway-b-max', 5, 8)
  const minTumble = tokenNumber('--petal-tumble-min', 2.4)
  const maxTumble = tokenNumber('--petal-tumble-max', 3.6)
  let tumbleY = randomBetween('--petal-tumble-min', '--petal-tumble-max', 2.4, 3.6)
  const gap = (maxTumble - minTumble) * 0.2
  if (Math.abs(tumbleY - tumbleX) < gap) {
    tumbleY = tumbleX + gap <= maxTumble ? tumbleX + gap : tumbleX - gap
  }
  const distance = window.innerHeight + height
  return {
    width,
    height,
    distance,
    duration: fall,
    swayA: sway * share,
    swayB: sway * (1 - share),
    swayAPeriod: swayA,
    swayBPeriod: swayB,
    swayADelay: -Math.random() * swayA,
    swayBDelay: -Math.random() * swayB,
    tumbleX,
    tumbleY,
    spin,
    tumbleXDelay: -Math.random() * tumbleX,
    tumbleYDelay: -Math.random() * tumbleY,
    spinDelay: -Math.random() * spin,
    dirX: Math.random() < 0.5 ? 'reverse' : 'normal',
    dirY: Math.random() < 0.5 ? 'reverse' : 'normal',
    dirZ: Math.random() < 0.5 ? 'reverse' : 'normal',
    opacity: randomBetween('--petal-opacity-min', '--petal-opacity-max', 0.85, 1),
  }
}

function sizeFor(art) {
  const narrow = window.innerWidth < tokenNumber('--petal-narrow', 760)
  const factor = narrow ? tokenNumber('--petal-size-narrow', 0.75) : 1
  const large = Math.random() < tokenNumber('--petal-large-chance', 0.167)
  const width = factor * (large
    ? randomBetween('--petal-size-large-min', '--petal-size-large-max', 150, 196)
    : randomBetween('--petal-size-min', '--petal-size-max', 78, 124))
  return { width, height: width * (art.height / art.width) }
}

function spreadCenters(count) {
  const centers = []
  const perSide = [Math.ceil(count / 2), Math.floor(count / 2)]
  ;['left', 'right'].forEach((side, sideIndex) => {
    const amount = perSide[sideIndex]
    if (!amount) return
    const [start, end] = sideRange(side)
    const span = Math.max(1, end - start)
    for (let index = 0; index < amount; index += 1) {
      const slot = span / amount
      const jitter = (Math.random() - 0.5) * slot * 0.3
      centers.push(start + (index + 0.5) * slot + jitter)
    }
  })
  return centers
}

function createPetal(id, others, lastImage, center) {
  const image = pickImage(lastImage, -1)
  const art = IMAGES[image]
  const { width, height } = sizeFor(art)
  const x = center == null ? pickX(width, others) : center - width / 2
  return {
    id,
    image,
    x,
    flight: 0,
    ...motion(width, height),
  }
}

function respawn(petal, others, lastImage) {
  const image = pickImage(lastImage, petal.image)
  const art = IMAGES[image]
  const { width, height } = sizeFor(art)
  const rest = others.filter((item) => item.id !== petal.id)
  return {
    ...petal,
    image,
    x: pickX(width, rest),
    flight: petal.flight + 1,
    ...motion(width, height),
  }
}

function seedPetals() {
  const full = petalCount()
  const lastImage = { current: -1 }
  const centers = spreadCenters(full)
  const seeded = []
  for (let i = 0; i < full; i += 1) {
    seeded.push(createPetal(i, seeded, lastImage, centers[i]))
  }
  return { petals: seeded, nextId: seeded.length, lastImage: lastImage.current }
}

export default function PetalLayer({ active }) {
  const [field, setField] = useState({
    petals: [],
    nextId: 0,
    lastImage: -1,
    started: false,
  })
  const [paused, setPaused] = useState(() => document.visibilityState === 'hidden')
  if (active && !field.started) {
    setField({ ...seedPetals(), started: true })
  }

  useEffect(() => {
    const onChange = () => setPaused(document.visibilityState === 'hidden')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  useEffect(() => {
    if (!active) return undefined
    const onResize = () => {
      const full = petalCount()
      setField((current) => {
        if (current.petals.length === full) return current
        if (current.petals.length > full) {
          return { ...current, petals: current.petals.slice(0, full) }
        }
        const petals = current.petals.slice()
        const lastImage = { current: current.lastImage }
        let nextId = current.nextId
        while (petals.length < full) {
          petals.push(createPetal(nextId, petals, lastImage))
          nextId += 1
        }
        return { ...current, petals, nextId, lastImage: lastImage.current }
      })
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [active])

  function onFallEnd(event) {
    if (event.animationName !== 'petal-layer-fall') return
    const id = Number(event.currentTarget.dataset.id)
    const flight = Number(event.currentTarget.dataset.flight)
    setField((current) => {
      const petal = current.petals.find((item) => item.id === id)
      if (!petal || petal.flight !== flight) return current
      const lastImage = { current: current.lastImage }
      const petals = current.petals.map((item) => (
        item.id === id ? respawn(item, current.petals, lastImage) : item
      ))
      return { ...current, petals, lastImage: lastImage.current }
    })
  }

  const { petals } = field
  const full = typeof window === 'undefined' ? 9 : petalCount()
  const className = paused ? 'petal-layer petal-layer--paused' : 'petal-layer'

  return (
    <div className={className} aria-hidden="true">
      <div className="petal-layer__space">
        {petals.map((petal, index) => {
          if (index >= full) return null
          const art = IMAGES[petal.image]
          return (
            <div
              key={`${petal.id}-${petal.flight}`}
              className="petal-layer__fall"
              data-id={petal.id}
              data-flight={petal.flight}
              onAnimationEnd={onFallEnd}
              style={{
                '--petal-x': `${petal.x}px`,
                '--petal-width': `${petal.width}px`,
                '--petal-height': `${petal.height}px`,
                '--petal-distance': `${petal.distance}px`,
                '--petal-duration': `${petal.duration}s`,
                '--petal-alpha': petal.opacity,
                '--petal-sway-a': `${petal.swayA}px`,
                '--petal-sway-b': `${petal.swayB}px`,
                '--petal-sway-a-period': `${petal.swayAPeriod}s`,
                '--petal-sway-b-period': `${petal.swayBPeriod}s`,
                '--petal-sway-a-delay': `${petal.swayADelay}s`,
                '--petal-sway-b-delay': `${petal.swayBDelay}s`,
                '--petal-tumble-x': `${petal.tumbleX}s`,
                '--petal-tumble-y': `${petal.tumbleY}s`,
                '--petal-spin': `${petal.spin}s`,
                '--petal-tumble-x-delay': `${petal.tumbleXDelay}s`,
                '--petal-tumble-y-delay': `${petal.tumbleYDelay}s`,
                '--petal-spin-delay': `${petal.spinDelay}s`,
              }}
            >
                <div className="petal-layer__fade">
                  <div className="petal-layer__sway">
                    <div className="petal-layer__drift">
                      <div className="petal-layer__turn">
                        <div className="petal-layer__pitch" style={{ animationDirection: petal.dirX }}>
                          <div className="petal-layer__yaw" style={{ animationDirection: petal.dirY }}>
                            <div className="petal-layer__spin" style={{ animationDirection: petal.dirZ }}>
                              <div className="petal-layer__face">
                                <img src={art.src} alt="" draggable="false" />
                              </div>
                              <div className="petal-layer__face petal-layer__face--back">
                                <img src={art.src} alt="" draggable="false" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
          )
        })}
      </div>
    </div>
  )
}
