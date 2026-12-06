import { BackgroundEffects, GradientOrb } from './BackgroundEffects.jsx'
import ComingSoon from './ComingSoon.jsx'
import ProjectCard from './ProjectCard.jsx'
import './SelectedWork.css'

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
  return (
    <section className="selected-work" id="about" data-tone="dark" aria-labelledby="selected-work-title">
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
      <div className="selected-work__inner">
        <div className="selected-work__heading">
          <svg
            className="selected-work__mark"
            width="50"
            height="22"
            viewBox="0 0 50.004 21.219"
            overflow="visible"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="22" height="8" rx="1" fill="currentColor" />
            <rect x="0" y="13" width="22" height="8" rx="1" fill="currentColor" />
            <rect x="28" y="0" width="10.214" height="9.429" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
            <rect x="39.79" y="0" width="10.214" height="9.429" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
            <rect x="28" y="11.79" width="10.214" height="9.429" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
            <rect x="39.79" y="11.79" width="10.214" height="9.429" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
          <h2 className="selected-work__title" id="selected-work-title">
            Selected Work
          </h2>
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
