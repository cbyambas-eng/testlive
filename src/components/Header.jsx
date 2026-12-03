import { useEffect, useRef, useState } from 'react'
import logoMark from '../assets/logo-mark.svg'
import Button from './Button.jsx'
import './Header.css'

export default function Header({ tone = 'dark' }) {
  const headerRef = useRef(null)
  const [overLight, setOverLight] = useState(false)
  const light = tone === 'auto' && overLight

  useEffect(() => {
    if (tone !== 'auto') return undefined
    const header = headerRef.current
    const section = document.querySelector('.case-study__content')
    if (!header || !section) return undefined

    let observer
    const watch = () => {
      observer?.disconnect()
      const navHeight = Math.round(header.getBoundingClientRect().height)
      // A top margin alone leaves a tall section intersecting the whole time,
      // so the observer never fires when its top crosses the nav. The bottom
      // margin keeps the root a 1px line at the bottom of the nav.
      const below = Math.max(0, window.innerHeight - navHeight - 1)
      observer = new IntersectionObserver(
        ([entry]) => {
          setOverLight(entry.boundingClientRect.top <= navHeight)
        },
        { rootMargin: `-${navHeight}px 0px -${below}px 0px`, threshold: [0, 1] },
      )
      observer.observe(section)
    }

    watch()
    const resize = new ResizeObserver(watch)
    resize.observe(header)
    window.addEventListener('resize', watch)
    return () => {
      observer?.disconnect()
      resize.disconnect()
      window.removeEventListener('resize', watch)
    }
  }, [tone])

  const className = [
    'header',
    tone === 'auto' ? 'header--sticky' : '',
    light ? 'header--light' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header ref={headerRef} className={className}>
      <a className="header__brand" href="#top">
        <img className="header__mark" src={logoMark} alt="" width="27" height="27" />
        <span className="header__wordmark">chuka.design</span>
      </a>
      <nav className="header__nav" aria-label="Primary">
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
