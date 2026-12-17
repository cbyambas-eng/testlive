import { useState } from 'react'
import { BackgroundEffects, GradientOrb } from './BackgroundEffects.jsx'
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
    company: 'Wells Fargo',
    product: 'developer portal',
    headline: [
      { text: 'Discovery user journey put a ' },
      { text: 'guided dashboard', strong: true },
      { text: ' on the 2026 roadmap' },
    ],
    caseStudyHref: '#wells-fargo',
    mediaSrc: new URL('../assets/case-studies/wells-fargo-developer-portal.mp4', import.meta.url).href,
    posterSrc: new URL('../assets/case-studies/wells-fargo-developer-portal.jpg', import.meta.url).href,
    mediaLabel: 'Wells Fargo developer portal',
  },
  {
    company: 'vmware',
    product: 'page composer',
    headline: [
      { text: '43 interviews shaped the page builder for an intranet that reaches ' },
      { text: '35,000 employees', strong: true },
    ],
    caseStudyHref: '#page-composer',
    mediaSrc: new URL('../assets/case-studies/vmware-page-composer.mp4', import.meta.url).href,
    posterSrc: new URL('../assets/case-studies/vmware-page-composer.jpg', import.meta.url).href,
    mediaLabel: 'VMware page composer',
  },
  {
    company: 'vmware',
    product: 'employee requested move',
    headline: [
      { text: 'Bringing employee move requests into one platform led to ' },
      { text: '40% faster decisions', strong: true },
    ],
    caseStudyHref: '#employee-requested-move',
    mediaSrc: new URL('../assets/case-studies/vmware-employee-requested-move.mp4', import.meta.url).href,
    posterSrc: new URL('../assets/case-studies/vmware-employee-requested-move.jpg', import.meta.url).href,
    mediaLabel: 'VMware employee requested move',
  },
  {
    company: 'Tangocode',
    product: 'fantasy football predictor',
    headline: [
      { text: 'Designed the machine learning fantasy app pitched to ' },
      { text: '10 investors', strong: true },
    ],
    caseStudyHref: '#fantasy-football',
    mediaSrc: new URL('../assets/case-studies/fantasy-football-predictor.mp4', import.meta.url).href,
    posterSrc: new URL('../assets/case-studies/fantasy-football-predictor.jpg', import.meta.url).href,
    mediaLabel: 'Fantasy football predictor',
  },
  {
    company: 'Tangocode',
    product: 'Mapscrops',
    headline: [
      { text: 'A data collection app that got a nonprofit to ' },
      { text: '100% accurate', strong: true },
      { text: ' field data' },
    ],
    caseStudyHref: '#mapscorps',
    mediaSrc: new URL('../assets/case-studies/mapscorps.mp4', import.meta.url).href,
    posterSrc: new URL('../assets/case-studies/mapscorps.jpg', import.meta.url).href,
    mediaLabel: 'MapsCorps data collection app',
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
        <BackgroundEffects />
        <GradientOrb
          width="512px"
          height="555px"
          top="-120px"
          left="70%"
          transform="rotate(-10deg) scaleX(1.14) scaleY(0.86)"
        />
        <GradientOrb
          width="689px"
          height="747px"
          top="calc(100% - 460px)"
          left="-200px"
          transform="rotate(16deg) scaleX(0.86) scaleY(1.12)"
        />
      </div>
      <div className="selected-work__inner">
        <div ref={heading.ref} className={`selected-work__heading ${heading.className}`}>
          <div className="selected-work__banner">
            <h2 className="selected-work__title reveal__line" id="selected-work-title" style={{ '--line': 0 }}>
              here's what i've been designing for the last 9 years
            </h2>
          </div>
          <div className="reveal__line" style={{ '--line': 1 }}>
            <ViewToggle layout={layout} onChange={chooseLayout} />
          </div>
        </div>
        <div className="selected-work__list">
          {projects.map((project) => (
            <ProjectCard key={project.caseStudyHref} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
