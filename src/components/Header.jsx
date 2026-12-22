import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import './Header.css'

function readToneText(node) {
  const target = node ?? document.documentElement
  return getComputedStyle(target).getPropertyValue('--tone-text').trim()
}

export default function Header({
  presence = 'shown',
  homeHref = '#top',
  contactHref = '#contact',
  workHref = '#about',
  showWork = false,
}) {
  const headerRef = useRef(null)
  const menuId = useId()
  const filterId = `mark-${useId().replace(/:/g, '')}`
  const [tone, setTone] = useState('dark')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [buttonColor, setButtonColor] = useState(() => readToneText())

  useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return
    const style = getComputedStyle(header)
    const content = header.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
    document.documentElement.style.setProperty('--header-content', `${Math.round(content)}px`)
    setButtonColor(readToneText(header))
  }, [tone, scrolled, open])

  useEffect(() => {
    const header = headerRef.current
    if (!header) return undefined

    const sentinel = document.querySelector('[data-header-sentinel]')
    let sectionObserver
    let sentinelObserver

    const watch = () => {
      sectionObserver?.disconnect()
      const style = getComputedStyle(header)
      const content = header.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)
      document.documentElement.style.setProperty('--header-content', `${Math.round(content)}px`)
      const navHeight = Math.round(header.getBoundingClientRect().height) || 1
      const below = window.innerHeight - navHeight - 1
      const active = new Set()

      sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) active.add(entry.target)
            else active.delete(entry.target)
          }

          let current = null
          for (const section of active) {
            const rect = section.getBoundingClientRect()
            if (rect.top <= navHeight && rect.bottom > navHeight) {
              if (!current || rect.top > current.top) current = { section, top: rect.top }
            }
          }

          setTone(current?.section.dataset.tone === 'light' ? 'light' : 'dark')
        },
        {
          rootMargin: `-${navHeight}px 0px -${below}px 0px`,
          threshold: [0, 1],
        },
      )

      document.querySelectorAll('section[data-tone]').forEach((section) => {
        sectionObserver.observe(section)
      })
    }

    watch()
    const resize = new ResizeObserver(watch)
    resize.observe(header)
    window.addEventListener('resize', watch)

    if (sentinel) {
      sentinelObserver = new IntersectionObserver(
        ([entry]) => setScrolled(!entry.isIntersecting),
        { threshold: 0 },
      )
      sentinelObserver.observe(sentinel)
    }

    return () => {
      sectionObserver?.disconnect()
      sentinelObserver?.disconnect()
      resize.disconnect()
      window.removeEventListener('resize', watch)
    }
  }, [scrolled])

  const className = [
    'header',
    presence === 'held' ? 'header--held' : '',
    presence === 'in' ? 'header--in' : '',
    presence === 'shown' ? 'header--shown' : '',
    scrolled ? 'header--scrolled' : '',
    open ? 'header--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header ref={headerRef} className={className} data-tone={tone}>
      <div className="header__inner">
        <a className="header__brand" href={homeHref}>
          <svg
            className="header__mark"
            width="27"
            height="27"
            viewBox="0 0 27 27"
            aria-hidden="true"
          >
            <circle cx="13.5" cy="13.5" r="11" fill="none" stroke="var(--tone-mark-ring)" />
            <g filter={`url(#${filterId})`}>
              <circle cx="13.5" cy="13.5" r="7.5" fill="var(--tone-mark-fill)" />
            </g>
            <defs>
              <filter
                id={filterId}
                x="0"
                y="0"
                width="27"
                height="27"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feColorMatrix
                  in="SourceAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.25 0"
                />
                <feBlend in2="shape" result="effect1_innerShadow" />
                <feGaussianBlur stdDeviation="3" result="effect2_foregroundBlur" />
              </filter>
            </defs>
          </svg>
          <span className="header__wordmark">chuka.design</span>
        </a>
        <div className="header__cluster">
          <div
            id={menuId}
            className={open ? 'header__links header__links--open' : 'header__links'}
          >
            {showWork ? (
              <a
                className="header__link"
                href={workHref}
                onClick={() => setOpen(false)}
              >
                work
              </a>
            ) : null}
            <a
              className="header__link"
              href="https://www.linkedin.com/in/chuka-byambasuren-98b98a74/"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              linkedin
            </a>
            <a
              className="header__link"
              href="https://chuka.design/assests/Resume/Chuka-Byambasuren-2026.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              resume
            </a>
          </div>
          <Button
            href={contactHref}
            tone={tone}
            textColor={buttonColor}
            lineColor={buttonColor}
            baseColor={buttonColor}
          >
            email
          </Button>
          <button
            className="header__menu"
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="header__menu-icon" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  )
}
