import './BackgroundEffects.css'

export function DiamondGlow({ width, height, top, left, twinkle = false, phase = 0 }) {
  return (
    <div
      className={twinkle ? 'diamond-glow diamond-glow--twinkle' : 'diamond-glow'}
      style={{ width, height, top, left, '--twinkle-phase': phase }}
      aria-hidden="true"
    />
  )
}

export function BackgroundEffects() {
  return <div className="background-effects" aria-hidden="true" />
}
