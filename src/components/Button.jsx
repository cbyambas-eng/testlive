import SpecularButton from './SpecularButton.jsx'
import './Button.css'

const toneColor = {
  dark: '#f3f3f3',
  light: '#1c1c1c',
}

export default function Button({ href, children, className, tone = 'dark', disabled, ...props }) {
  const classes = className ? `button ${className}` : 'button'
  const color = toneColor[tone] ?? toneColor.dark

  return (
    <SpecularButton
      href={href}
      className={classes}
      tone={tone}
      disabled={disabled}
      size="lg"
      radius={6}
      tintOpacity={0}
      textColor={color}
      lineColor={color}
      baseColor={color}
      thickness={1}
      glow={0.6}
      idleIntensity={disabled ? 0 : 0.35}
      shineSize={10}
      shineFade={34}
      proximity={160}
      followMouse={!disabled}
      {...props}
    >
      {children}
    </SpecularButton>
  )
}
