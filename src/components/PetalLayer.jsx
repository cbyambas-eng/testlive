import { useEffect, useState } from 'react'
import './PetalLayer.css'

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

function pickX(width, others) {
  const view = window.innerWidth
  const minRatio = tokenNumber('--petal-x-min', 5) / 100
  const maxRatio = tokenNumber('--petal-x-max', 95) / 100
  const min = view * minRatio
  const max = Math.max(min, view * maxRatio - width)
  let best = min
  let bestScore = -1

  for (let sample = 0; sample < 16; sample += 1) {
    const left = min + Math.random() * (max - min)
    const center = left + width / 2
    let score = view
    for (const other of others) {
      const otherCenter = other.x + other.width / 2
      score = Math.min(score, Math.abs(center - otherCenter))
    }
    if (score > bestScore) {
      bestScore = score
      best = left
    }
  }

  return best
}

function seedFlight(petal) {
  const duration = randomBetween('--petal-fall-min', '--petal-fall-max', 16, 22)
  const swing = randomBetween('--petal-swing-min', '--petal-swing-max', 5, 7)
  const distance = Math.max(window.innerHeight - petal.y + petal.height, petal.height)

  return {
    id: petal.id,
    src: petal.src,
    x: petal.x,
    y: petal.y,
    width: petal.width,
    height: petal.height,
    baseWidth: petal.width,
    baseHeight: petal.height,
    rotation: petal.rotation || 0,
    duration,
    swing,
    swingDelay: 0,
    distance,
    flight: 0,
  }
}

function respawn(flight, others) {
  const scale = randomBetween('--petal-scale-min', '--petal-scale-max', 0.6, 1)
  const width = flight.baseWidth * scale
  const height = flight.baseHeight * scale
  const x = pickX(width, others.filter((item) => item.id !== flight.id))
  const y = -height
  const duration = randomBetween('--petal-fall-min', '--petal-fall-max', 16, 22)
  const swing = randomBetween('--petal-swing-min', '--petal-swing-max', 5, 7)

  return {
    ...flight,
    x,
    y,
    width,
    height,
    rotation: 0,
    duration,
    swing,
    swingDelay: -Math.random() * swing,
    distance: window.innerHeight + height,
    flight: flight.flight + 1,
  }
}

export default function PetalLayer({ petals }) {
  const [flights, setFlights] = useState([])
  const [paused, setPaused] = useState(() => document.visibilityState === 'hidden')

  const missing = petals.filter(
    (petal) => petal?.id && petal.src && !flights.some((flight) => flight.id === petal.id),
  )
  if (missing.length) {
    const room = Math.max(0, tokenNumber('--petal-count', 6) - flights.length)
    const added = missing.slice(0, room).map(seedFlight)
    if (added.length) {
      setFlights((current) => {
        const ids = new Set(current.map((flight) => flight.id))
        const next = added.filter((flight) => !ids.has(flight.id))
        if (!next.length) return current
        return [...current, ...next]
      })
    }
  }

  useEffect(() => {
    const onChange = () => setPaused(document.visibilityState === 'hidden')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  function onFallEnd(event) {
    if (event.animationName !== 'petal-layer-fall') return
    const id = event.currentTarget.dataset.id
    const flightNumber = Number(event.currentTarget.dataset.flight)
    setFlights((current) => {
      const flight = current.find((item) => item.id === id)
      if (!flight || flight.flight !== flightNumber) return current
      return current.map((item) => (item.id === id ? respawn(item, current) : item))
    })
  }

  const className = paused ? 'petal-layer petal-layer--paused' : 'petal-layer'

  return (
    <div className={className} aria-hidden="true">
      {flights.map((flight) => (
        <div
          key={`${flight.id}-${flight.flight}`}
          className="petal-layer__fall"
          data-id={flight.id}
          data-flight={flight.flight}
          onAnimationEnd={onFallEnd}
          style={{
            '--petal-x': `${flight.x}px`,
            '--petal-y': `${flight.y}px`,
            '--petal-width': `${flight.width}px`,
            '--petal-height': `${flight.height}px`,
            '--petal-distance': `${flight.distance}px`,
            '--petal-duration': `${flight.duration}s`,
            '--petal-swing-duration': `${flight.swing}s`,
            '--petal-swing-delay': `${flight.swingDelay}s`,
            '--petal-spin': `${flight.rotation}deg`,
          }}
        >
          <div className="petal-layer__swing">
            <img className="petal-layer__image" src={flight.src} alt="" />
          </div>
        </div>
      ))}
    </div>
  )
}
