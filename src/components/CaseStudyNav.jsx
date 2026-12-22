import { useEffect, useState } from 'react'
import { CASE_STUDY_SECTIONS } from '../data/caseStudies.js'
import { scrollToTarget } from '../scroll.js'
import './CaseStudyNav.css'

function headerOffset() {
  const header = document.querySelector('.header')
  return header ? Math.round(header.getBoundingClientRect().height) : 0
}

function reachGap() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--space-6').trim()
  const value = Number.parseFloat(raw)
  return Number.isFinite(value) ? value : 0
}

function sectionInView() {
  const offset = headerOffset() + reachGap()
  let current = CASE_STUDY_SECTIONS[0].id

  for (const section of CASE_STUDY_SECTIONS) {
    const node = document.getElementById(section.id)
    if (!node) continue
    if (node.getBoundingClientRect().top - offset <= 0) current = section.id
  }

  return current
}

export default function CaseStudyNav() {
  const [active, setActive] = useState(CASE_STUDY_SECTIONS[0].id)

  useEffect(() => {
    const update = () => setActive(sectionInView())
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const goTo = (event, id) => {
    event.preventDefault()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scrollToTarget(id, { immediate: reduced })
    window.history.replaceState(null, '', `#${id}`)
    setActive(id)
  }

  return (
    <nav className="case-nav" aria-label="On this page">
      <p className="case-nav__label">on this page</p>
      <ol className="case-nav__list">
        {CASE_STUDY_SECTIONS.map((section) => {
          const isActive = section.id === active
          return (
            <li key={section.id}>
              <a
                className={isActive ? 'case-nav__link case-nav__link--active' : 'case-nav__link'}
                href={`#${section.id}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => goTo(event, section.id)}
              >
                [{section.number}] {section.label}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
