import { useEffect, useId, useRef, useState } from 'react'
import logoMark from '../assets/logo-mark.svg'
import logoMarkLight from '../assets/logo-mark-light.svg'
import Button from './Button.jsx'
import './Header.css'

export default function Header({ tone = 'dark' }) {
  const headerRef = useRef(null)
  const menuId = useId()
  const [overLight, setOverLight] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const light = tone === 'auto' && overLight

  useEffect(() => {
    if (tone !== 'auto') return undefined
    const header = headerRef.current
    const page = header?.closest('.nav-test')
    if (!header || !page) return undefined

    const sections = page.querySelectorAll('[data-nav-tone]')
    const sentinel = page.querySelector('[data-nav-sentinel]')
    let sectionObserver
    let sentinelObserver

    const watchSections = () => {
      sectionObserver?.disconnect()
      const navHeight = Math.round(header.getBoundingClientRect().height) || 1
      page.style.setProperty('--nav-offset', `${navHeight}px`)
      const line = Math.max(0, Math.round(navHeight / 2))
      const below = Math.max(0, window.innerHeight - line - 1)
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
            if (rect.top <= line && rect.bottom >= line) current = section
          }
          if (current) setOverLight(current.dataset.navTone === 'light')
        },
        {
          rootMargin: `-${line}px 0px -${below}px 0px`,
          threshold: [0, 1],
        },
      )
      sections.forEach((section) => sectionObserver.observe(section))
    }

    watchSections()
    const resize = new ResizeObserver(watchSections)
    resize.observe(header)
    window.addEventListener('resize', watchSections)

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
      window.removeEventListener('resize', watchSections)
    }
  }, [tone])

  const className = [
    'header',
    light ? 'header--light' : 'header--dark',
    tone === 'auto' && scrolled ? 'header--scrolled' : '',
    open ? 'header--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header ref={headerRef} className={className}>
      <a className="header__brand" href="#top">
        <img className="header__mark header__mark--on-dark" src={logoMark} alt="" width="27" height="27" />
        <img className="header__mark header__mark--on-light" src={logoMarkLight} alt="" width="27" height="27" />
        <span className="header__wordmark">chuka.design</span>
      </a>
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
      <nav
        id={menuId}
        className={open ? 'header__nav header__panel header__panel--open' : 'header__nav header__panel'}
        aria-label="Primary"
      >
        <a className="header__link" href="#about">
          about
        </a>
        <a
          className="header__link"
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          linkedin
        </a>
        <a className="header__link" href="#resume">
          resume
        </a>
        <Button href="#contact" tone={light ? 'light' : 'dark'}>contact</Button>
      </nav>
    </header>
  )
}
