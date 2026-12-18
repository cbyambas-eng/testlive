import { useEffect, useLayoutEffect, useState } from 'react'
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
    ? tokenNumber('--petal-count-narrow', 22)
    : tokenNumber('--petal-count', 32)
}

function rose() {
  const flower = document.querySelector('.hero__flower')
  const page = document.querySelector('.page')
  const pageBox = page ? page.getBoundingClientRect() : { left: 0, top: 0 }
  const pageHeight = page ? page.scrollHeight : window.innerHeight
  if (!flower) {
    return {
      x: window.innerWidth * 0.7,
      y: window.innerHeight * 0.42,
      width: window.innerWidth * 0.24,
      height: window.innerHeight * 0.46,
      pageHeight,
    }
  }
  const box = flower.getBoundingClientRect()
  return {
    x: box.left - pageBox.left,
    y: box.top - pageBox.top,
    width: box.width,
    height: box.height,
    pageHeight,
  }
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

function leftEdgeX(width) {
  const visible = Math.min(width, tokenNumber('--space-6', 48))
  const minLeft = visible - width
  return minLeft + Math.random() * -minLeft
}

function rightEdgeX(width) {
  const visible = Math.min(width, tokenNumber('--space-6', 48))
  const minLeft = window.innerWidth - width
  const maxLeft = window.innerWidth - visible
  return minLeft + Math.random() * (maxLeft - minLeft)
}

function sweepCss(holdPct, arrivePct) {
  return `@keyframes petal-layer-sweep {
  from {
    transform: translate3d(0, 0, 0);
    animation-timing-function: var(--motion-petal-approach);
  }
  ${holdPct}% {
    transform: translate3d(var(--petal-hold-x), 0, 0);
    animation-timing-function: var(--motion-petal-sweep);
  }
  ${arrivePct}% {
    transform: translate3d(var(--petal-drift), 0, 0);
  }
  to {
    transform: translate3d(var(--petal-drift), 0, 0);
  }
}`
}

function sweepStops() {
  const page = document.querySelector('.page')
  const makers = document.getElementById('makers')
  const flower = document.querySelector('.hero__flower')
  const pageBox = page ? page.getBoundingClientRect() : { top: 0 }
  const pageHeight = page ? page.scrollHeight : window.innerHeight
  const flowerBox = flower ? flower.getBoundingClientRect() : null
  const release = flowerBox
    ? flowerBox.top - pageBox.top + flowerBox.height * 0.55
    : window.innerHeight * 0.42
  const distance = Math.max(window.innerHeight, pageHeight - release)
  let hold = tokenNumber('--petal-hold-at', 0.74)
  let arrive = tokenNumber('--petal-sweep-at', 0.88)
  if (makers) {
    const box = makers.getBoundingClientRect()
    hold = (box.top - pageBox.top - release) / distance
    arrive = (box.bottom - pageBox.top - release) / distance
  }
  const holdPct = Math.round(Math.min(0.86, Math.max(0.35, hold)) * 100)
  let arrivePct = Math.round(Math.min(0.98, Math.max(0.5, arrive)) * 100)
  if (arrivePct <= holdPct) arrivePct = Math.min(98, holdPct + 8)
  return sweepCss(holdPct, arrivePct)
}

function motion(width, height, progress) {
  const source = rose()
  const fall = randomBetween('--petal-fall-min', '--petal-fall-max', 8, 12)
  const front = Math.random() < 0.5
  const sway = randomBetween('--petal-sway-min', '--petal-sway-max', 20, 40)
  const share = tokenNumber('--petal-sway-share', 0.62)
  const swayA = randomBetween('--petal-sway-a-min', '--petal-sway-a-max', 3, 5)
  const swayB = randomBetween('--petal-sway-b-min', '--petal-sway-b-max', 5, 8)
  const rock = randomBetween('--petal-rock-min', '--petal-rock-max', 8, 16)
  const rockPeriod = randomBetween('--petal-rock-period-min', '--petal-rock-period-max', 3.5, 6)
  const x = source.x + source.width * (0.08 + Math.random() * 0.78) - width / 2
  const y = source.y + source.height * (0.34 + Math.random() * 0.4) - height / 2
  const distance = Math.max(window.innerHeight * 0.85, source.pageHeight - y)
  const rightX = rightEdgeX(width)
  const leftX = leftEdgeX(width)
  const duration = fall * (distance / window.innerHeight)
  const exit = Math.max(160, source.height * 0.46)
  const fade = Math.max(0.7, duration * (exit / distance))
  return {
    x,
    y,
    front,
    fade,
    width,
    height,
    holdX: rightX - x,
    drift: leftX - x,
    distance,
    duration,
    fallDelay: -duration * progress,
    swayA: sway * share,
    swayB: sway * (1 - share),
    swayAPeriod: swayA,
    swayBPeriod: swayB,
    swayADelay: -Math.random() * swayA,
    swayBDelay: -Math.random() * swayB,
    rock,
    rockPeriod,
    rockDelay: -Math.random() * rockPeriod,
    opacity: randomBetween('--petal-opacity-min', '--petal-opacity-max', 1, 1),
  }
}

function sizeFor(art) {
  const narrow = window.innerWidth < tokenNumber('--petal-narrow', 760)
  const factor = narrow ? tokenNumber('--petal-size-narrow', 0.75) : 1
  const large = Math.random() < tokenNumber('--petal-large-chance', 0.167)
  const width = factor * (large
    ? randomBetween('--petal-size-large-min', '--petal-size-large-max', 132, 168)
    : randomBetween('--petal-size-min', '--petal-size-max', 78, 124))
  return { width, height: width * (art.height / art.width) }
}

function createPetal(id, lastImage, progress) {
  const image = pickImage(lastImage, -1)
  const art = IMAGES[image]
  const { width, height } = sizeFor(art)
  return {
    id,
    image,
    flight: 0,
    ...motion(width, height, progress),
  }
}

function respawn(petal, lastImage) {
  const image = pickImage(lastImage, petal.image)
  const art = IMAGES[image]
  const { width, height } = sizeFor(art)
  return {
    ...petal,
    image,
    flight: petal.flight + 1,
    ...motion(width, height, 0),
  }
}

function seedPetals() {
  const full = petalCount()
  const lastImage = { current: -1 }
  const progress = Array.from({ length: full }, (_, index) => (index + 0.5) / full)
  for (let index = progress.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1))
    ;[progress[index], progress[swap]] = [progress[swap], progress[index]]
  }
  const seeded = []
  for (let i = 0; i < full; i += 1) {
    seeded.push(createPetal(i, lastImage, progress[i]))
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

  useLayoutEffect(() => {
    if (!active) return undefined
    const style = document.createElement('style')
    style.id = 'petal-sweep-stops'
    const write = () => {
      const next = sweepStops()
      if (style.textContent !== next) style.textContent = next
    }
    write()
    document.head.appendChild(style)
    const page = document.querySelector('.page')
    const observer = new ResizeObserver(write)
    if (page) observer.observe(page)
    window.addEventListener('resize', write)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', write)
      style.remove()
    }
  }, [active])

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
          petals.push(createPetal(nextId, lastImage, 0))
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
        item.id === id ? respawn(item, lastImage) : item
      ))
      return { ...current, petals, lastImage: lastImage.current }
    })
  }

  const { petals } = field
  const full = typeof window === 'undefined' ? 32 : petalCount()
  const pausedClass = paused ? ' petal-layer--paused' : ''

  function layer(front) {
    return (
      <div
        className={`petal-layer${front ? ' petal-layer--front' : ''}${pausedClass}`}
        aria-hidden="true"
      >
        <div className="petal-layer__space">
          {petals.map((petal, index) => {
            if (index >= full || petal.front !== front) return null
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
                  '--petal-y': `${petal.y}px`,
                  '--petal-drift': `${petal.drift}px`,
                  '--petal-hold-x': `${petal.holdX}px`,
                  '--petal-width': `${petal.width}px`,
                  '--petal-height': `${petal.height}px`,
                  '--petal-distance': `${petal.distance}px`,
                  '--petal-duration': `${petal.duration}s`,
                  '--petal-fade': `${petal.fade}s`,
                  '--petal-alpha': petal.opacity,
                  '--petal-sway-a': `${petal.swayA}px`,
                  '--petal-sway-b': `${petal.swayB}px`,
                  '--petal-sway-a-period': `${petal.swayAPeriod}s`,
                  '--petal-sway-b-period': `${petal.swayBPeriod}s`,
                  '--petal-fall-delay': `${petal.fallDelay}s`,
                  '--petal-sway-a-delay': `${petal.swayADelay}s`,
                  '--petal-sway-b-delay': `${petal.swayBDelay}s`,
                  '--petal-rock': `${petal.rock}deg`,
                  '--petal-rock-period': `${petal.rockPeriod}s`,
                  '--petal-rock-delay': `${petal.rockDelay}s`,
                }}
              >
                <div className="petal-layer__sweep">
                  <div className="petal-layer__fade">
                    <div className="petal-layer__sway">
                      <div className="petal-layer__drift">
                        <div className="petal-layer__rock">
                          <img src={art.src} alt="" draggable="false" />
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

  return (
    <>
      {layer(false)}
      {layer(true)}
    </>
  )
}
