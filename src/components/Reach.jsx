import { useEffect, useState } from 'react'
import { DiamondGlow } from './BackgroundEffects.jsx'
import Button from './Button.jsx'
import Footer from './Footer.jsx'
import { useReveal } from './Reveal.jsx'
import './Reach.css'

const EMAIL = 'cbyambas@gmail.com'

const links = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chuka-byambasuren-98b98a74/',
  },
  {
    label: 'Resume',
    href: 'https://chuka.design/assests/Resume/Chuka-Byambasuren-2026.pdf',
  },
  {
    label: 'Github',
    href: 'https://github.com/',
  },
]

const diamonds = [
  { width: 'calc(287 / 1512 * 100cqi)', height: 'calc(251 / 1512 * 100cqi)', top: '7.4%', left: '79.9%', phase: 1 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '16.5%', left: '5.7%', phase: 4 },
  { width: 'calc(287 / 1512 * 100cqi)', height: 'calc(251 / 1512 * 100cqi)', top: '25.2%', left: '11.8%', phase: 0 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '36%', left: '69.9%', phase: 6 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '40.5%', left: '29.4%', phase: 2 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '40.8%', left: '79.9%', phase: 8 },
  { width: 'calc(150 / 1512 * 100cqi)', height: 'calc(131 / 1512 * 100cqi)', top: '45%', left: '47%', phase: 3 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '48.4%', left: '60.2%', phase: 5 },
  { width: 'calc(95 / 1512 * 100cqi)', height: 'calc(83 / 1512 * 100cqi)', top: '52.6%', left: '38.6%', phase: 7 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '57.8%', left: '43.7%', phase: 1 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '61.3%', left: '2.3%', phase: 4 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '61.8%', left: '52.4%', phase: 9 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '61.8%', left: '29.4%', phase: 2 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '62.3%', left: '65.9%', phase: 6 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '73%', left: '81.5%', phase: 0 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '75.2%', left: '19.1%', phase: 3 },
]

function copiedHold() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--motion-reach-copied').trim()
  const value = Number.parseFloat(raw)
  if (!Number.isFinite(value)) return 1600
  return raw.endsWith('ms') ? value : value * 1000
}

export default function Reach() {
  const intro = useReveal()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), copiedHold())
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="reach" id="contact" data-tone="dark" aria-labelledby="reach-title">
      <div className="reach__atmosphere" aria-hidden="true">
        {diamonds.map((diamond) => (
          <DiamondGlow key={`${diamond.top}-${diamond.left}`} {...diamond} twinkle />
        ))}
      </div>
      <div ref={intro.ref} className={`reach__intro ${intro.className}`}>
        <h2 className="reach__title reveal__line" id="reach-title" style={{ '--line': 0 }}>
          say hi, you can reach me at...
        </h2>
        <div className="reach__actions reveal__line" style={{ '--line': 1 }}>
          {links.map((link) => (
            <Button key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </Button>
          ))}
          <Button
            className="reach__mail"
            aria-label={copied ? 'Email address copied' : 'Copy email address'}
            onClick={copyEmail}
          >
            Email
            <span className="reach__badge" aria-live="polite">
              {copied ? 'copied' : 'copy'}
            </span>
          </Button>
        </div>
      </div>
      <Footer />
    </section>
  )
}
