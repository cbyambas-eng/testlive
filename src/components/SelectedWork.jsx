import { DiamondGlow } from './BackgroundEffects.jsx'
import ProjectCard from './ProjectCard.jsx'
import { useReveal } from './Reveal.jsx'
import './SelectedWork.css'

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
  const heading = useReveal()

  return (
    <section
      className="selected-work"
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
          <div className="selected-work__banner">
            <h2 className="selected-work__title reveal__line" id="selected-work-title" style={{ '--line': 0 }}>
              here's what i've been designing for the last 9 years
            </h2>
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
