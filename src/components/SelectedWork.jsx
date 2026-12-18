import { useState } from 'react'
import { DiamondGlow } from './BackgroundEffects.jsx'
import ComingSoon from './ComingSoon.jsx'
import ProjectCard from './ProjectCard.jsx'
import { useReveal } from './Reveal.jsx'
import ViewToggle from './ViewToggle.jsx'
import './SelectedWork.css'

const LAYOUT_KEY = 'selected-work-layout'

function storedLayout() {
  try {
    const value = window.localStorage.getItem(LAYOUT_KEY)
    if (value === 'stack' || value === 'grid') return value
  } catch {
    /* storage unavailable */
  }
  return 'stack'
}

const projects = [
  {
    panelColor: 'var(--color-panel-olive)',
    role: 'Lead Designer',
    type: '0 → 1',
    years: '2024 – Present',
    companyName: 'Wells Fargo',
    projectTitle: 'Developer Portal Dashboard',
    description:
      'Leading design strategy for an external developer platform, partnering with a fintech-focused design system team and shaping dashboard experiences from developer personas and discovery work.',
    caseStudyHref: '#wells-fargo',
    mediaType: 'image',
    mediaSrc: new URL(
      '../assets/case-studies/wells-fargo-developer-portal.png',
      import.meta.url,
    ).href,
    imageAlt: 'Developer Portal Dashboard',
    frame: 'desktop',
  },
  {
    panelColor: 'var(--color-panel-maroon)',
    role: 'Lead Designer',
    type: '0 → 1',
    years: '2021 – 2024',
    companyName: 'VMware',
    projectTitle: 'Employee Requested Move',
    description:
      'Unified fragmented HR workflows into a single streamlined platform by mapping service blueprints across centers of excellence and running 1:1 interviews to uncover pain points, resulting in a 40% boost in employee productivity.',
    caseStudyHref: '#erm',
    mediaType: 'image',
    mediaSrc: new URL('../assets/case-studies/vmware-erm.png', import.meta.url).href,
    imageAlt: 'Employee Requested Move',
    frame: 'desktop',
  },
  {
    panelColor: 'var(--color-panel-olive)',
    role: 'Lead Designer',
    type: 'End-to-end',
    years: '2021 – 2024',
    companyName: 'VMware',
    projectTitle: 'Page Composer',
    description:
      'Led design and launch of a self-service page composer for 35,000 employees, running 43 behavioral interviews and validating the final design through usability testing. Boosted productivity by 30% through a reusable design system.',
    caseStudyHref: '#page-composer',
    mediaType: 'video',
    mediaSrc: new URL(
      '../assets/case-studies/vmware-page-composer.mp4',
      import.meta.url,
    ).href,
    imageAlt: 'Page Composer',
    frame: 'desktop',
  },
  {
    panelColor: 'var(--color-panel-maroon)',
    role: 'Lead Designer',
    type: '0 → 1',
    years: '2018 – 2021',
    companyName: 'TangoCode',
    projectTitle: 'MapsCorps',
    description:
      'Designed a data collection app for a nonprofit, facilitating full-day workshops to map user journeys and define key workflows, then validating through 1:1 usability interviews. Tripled admin response time with 100% data accuracy.',
    caseStudyHref: '#mapscorps',
    mediaType: 'image',
    mediaSrc: new URL('../assets/case-studies/mapscorps.png', import.meta.url).href,
    imageAlt: 'MapsCorps',
    frame: 'phones',
  },
  {
    panelColor: 'var(--color-panel-olive)',
    role: 'Lead Designer',
    type: '0 → 1',
    years: '2018 – 2021',
    companyName: 'TangoCode',
    projectTitle: 'Fantasy Football Predictor',
    description:
      'Collaborated with a cross-functional team to launch a fantasy football app using machine learning and complex data analytics, positioning it for pitches to 10 targeted venture capital firms.',
    caseStudyHref: '#fantasy',
    mediaType: 'video',
    mediaSrc: new URL(
      '../assets/case-studies/fantasy-football-predictor.mp4',
      import.meta.url,
    ).href,
    imageAlt: 'Fantasy Football Predictor',
    frame: 'handsets',
  },
]

export default function SelectedWork() {
  const [layout, setLayout] = useState(storedLayout)
  const heading = useReveal()

  function chooseLayout(next) {
    setLayout(next)
    try {
      window.localStorage.setItem(LAYOUT_KEY, next)
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <section
      className={layout === 'grid' ? 'selected-work selected-work--grid' : 'selected-work'}
      id="about"
      data-tone="dark"
      aria-labelledby="selected-work-title"
    >
      <div className="selected-work__atmosphere" aria-hidden="true">
        <DiamondGlow width="calc(338 / 1512 * 100cqi)" height="calc(296 / 1512 * 100cqi)" top="-6%" left="74%" phase={2} twinkle />
        <DiamondGlow width="calc(208 / 1512 * 100cqi)" height="calc(182 / 1512 * 100cqi)" top="58%" left="-3%" phase={6} twinkle />
        <DiamondGlow width="calc(136 / 1512 * 100cqi)" height="calc(119 / 1512 * 100cqi)" top="36%" left="86%" phase={4} twinkle />
      </div>
      <div className="selected-work__inner">
        <div ref={heading.ref} className={`selected-work__heading ${heading.className}`}>
          <h2 className="selected-work__title reveal__line" id="selected-work-title" style={{ '--line': 0 }}>
            Selected Work
          </h2>
          <ViewToggle layout={layout} onChange={chooseLayout} />
        </div>
        <div className="selected-work__list">
          {projects.map((project) => (
            <ProjectCard key={project.caseStudyHref} {...project} />
          ))}
        </div>
        <ComingSoon />
      </div>
    </section>
  )
}
