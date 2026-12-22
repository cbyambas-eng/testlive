import { caseStudyPath } from '../data/caseStudies.js'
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
    caseStudyHref: caseStudyPath('wells-fargo'),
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
    caseStudyHref: caseStudyPath('page-composer'),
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
    caseStudyHref: caseStudyPath('employee-requested-move'),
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
    caseStudyHref: caseStudyPath('fantasy-football'),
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
    caseStudyHref: caseStudyPath('mapscorps'),
    mediaSrc: new URL('../assets/case-studies/mapscorps.mp4', import.meta.url).href,
    posterSrc: new URL('../assets/case-studies/mapscorps.jpg', import.meta.url).href,
    mediaLabel: 'MapsCorps data collection app',
  },
]

const diamonds = [
  { width: 'calc(338 / 1512 * 100cqi)', height: 'calc(296 / 1512 * 100cqi)', top: '-4%', left: '72%', phase: 2 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '7%', left: '-6%', phase: 5 },
  { width: 'calc(136 / 1512 * 100cqi)', height: 'calc(119 / 1512 * 100cqi)', top: '14%', left: '86%', phase: 1 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '24%', left: '-4%', phase: 8 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '33%', left: '78%', phase: 3 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '41%', left: '4%', phase: 6 },
  { width: 'calc(338 / 1512 * 100cqi)', height: 'calc(296 / 1512 * 100cqi)', top: '50%', left: '-8%', phase: 0 },
  { width: 'calc(136 / 1512 * 100cqi)', height: 'calc(119 / 1512 * 100cqi)', top: '59%', left: '84%', phase: 4 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '68%', left: '-3%', phase: 7 },
  { width: 'calc(146 / 1512 * 100cqi)', height: 'calc(128 / 1512 * 100cqi)', top: '77%', left: '76%', phase: 2 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '86%', left: '6%', phase: 9 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '94%', left: '70%', phase: 5 },
  { width: 'calc(136 / 1512 * 100cqi)', height: 'calc(119 / 1512 * 100cqi)', top: '23%', left: '31%', phase: 3 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '24%', left: '48%', phase: 8 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '22%', left: '62%', phase: 1 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '42%', left: '24%', phase: 5 },
  { width: 'calc(338 / 1512 * 100cqi)', height: 'calc(296 / 1512 * 100cqi)', top: '40%', left: '42%', phase: 0 },
  { width: 'calc(136 / 1512 * 100cqi)', height: 'calc(119 / 1512 * 100cqi)', top: '43%', left: '66%', phase: 2 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '62%', left: '28%', phase: 7 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '61%', left: '51%', phase: 4 },
  { width: 'calc(136 / 1512 * 100cqi)', height: 'calc(119 / 1512 * 100cqi)', top: '62%', left: '70%', phase: 9 },
  { width: 'calc(136 / 1512 * 100cqi)', height: 'calc(119 / 1512 * 100cqi)', top: '80%', left: '22%', phase: 6 },
  { width: 'calc(208 / 1512 * 100cqi)', height: 'calc(182 / 1512 * 100cqi)', top: '79%', left: '45%', phase: 3 },
  { width: 'calc(114 / 1512 * 100cqi)', height: 'calc(100 / 1512 * 100cqi)', top: '81%', left: '64%', phase: 1 },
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
        {diamonds.map((diamond) => (
          <DiamondGlow key={`${diamond.top}-${diamond.left}`} {...diamond} twinkle />
        ))}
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
