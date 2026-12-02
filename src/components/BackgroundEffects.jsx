import './BackgroundEffects.css'

export function GradientOrb({ width, height, top, left, transform, gradient }) {
  return (
    <div
      className="gradient-orb"
      style={{
        width,
        height,
        top,
        left,
        transform,
        '--orb-gradient': gradient,
      }}
      aria-hidden="true"
    />
  )
}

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
