const wellsHero = new URL('../assets/case-studies/layout/wells-fargo-hero.png', import.meta.url).href
const wellsDoc = new URL('../assets/case-studies/layout/wells-fargo-documentation.png', import.meta.url).href
const wellsPoster = new URL('../assets/case-studies/wells-fargo-developer-portal.jpg', import.meta.url).href
const pageComposer = new URL('../assets/case-studies/vmware-page-composer.jpg', import.meta.url).href
const employeeMove = new URL('../assets/case-studies/vmware-employee-requested-move.jpg', import.meta.url).href
const fantasyFootball = new URL('../assets/case-studies/fantasy-football-predictor.jpg', import.meta.url).href
const mapscorps = new URL('../assets/case-studies/mapscorps.jpg', import.meta.url).href

export const CASE_STUDY_SECTIONS = [
  { id: 'context', number: '01', label: 'context' },
  { id: 'problem', number: '02', label: 'problem' },
  { id: 'my-role', number: '03', label: 'my role' },
  { id: 'user-journey', number: '04', label: 'user journey' },
  { id: 'blueprint-service', number: '05', label: 'blueprint service' },
  { id: 'findings-constraints', number: '06', label: 'findings & constraints' },
  { id: 'design-decisions', number: '07', label: 'design decisions' },
  { id: 'final-solution', number: '08', label: 'final solution' },
]

const placeholderBody = 'Placeholder copy for this section. The case study template keeps the same layout on every project, and the writing and images will change once the real content is ready.'

function laterSections(imageSrc, imageAlt) {
  return {
    'user-journey': {
      body: placeholderBody,
      placeholder: true,
    },
    'blueprint-service': {
      body: placeholderBody,
      placeholder: true,
    },
    'findings-constraints': {
      body: placeholderBody,
      placeholder: true,
    },
    'design-decisions': {
      body: placeholderBody,
      placeholder: true,
    },
    'final-solution': {
      body: placeholderBody,
      caption: 'Placeholder image',
      imageSrc,
      imageAlt,
    },
  }
}

export const caseStudies = [
  {
    slug: 'wells-fargo',
    company: 'wells fargo',
    product: 'developer portal',
    title: 'Developer Portal Dashboard',
    headline: 'Transforming confusing post login experience into a guided, self-service dashboard.',
    summary: '[The product impact summary]',
    heroSrc: wellsHero,
    heroAlt: 'Wells Fargo developer portal dashboard',
    sections: {
      context: {
        body: 'This was a gap the team and I uncovered after I spent time on discovery work: end to end user journeys and a service blueprint. That discovery work helped prioritize items on the 2026 roadmap. For this case study, I\'ll dig deeper into the research, the constraints, and the result',
      },
      problem: {
        body: 'There were no requirements with this initiative. The team and I viewed the Developer Portal as an evolving platform, and on the surface we knew what the pain points were.',
        caption: 'Post-login landing page',
        imageSrc: wellsDoc,
        imageAlt: 'Wells Fargo developer portal documentation page',
      },
      'my-role': {
        body: 'I wanted to understand, from deep within the business, what was actually causing the issues and how the backend was structured. So I broke down two distinct personas for the Developer Portal.',
      },
      ...laterSections(wellsPoster, 'Wells Fargo developer portal'),
    },
  },
  {
    slug: 'page-composer',
    company: 'vmware',
    product: 'page composer',
    title: 'Page Composer',
    headline: 'Placeholder headline for the page composer case study.',
    summary: '[The product impact summary]',
    heroSrc: pageComposer,
    heroAlt: 'VMware page composer',
    sections: {
      context: { body: placeholderBody },
      problem: {
        body: placeholderBody,
        caption: 'Placeholder image',
        imageSrc: pageComposer,
        imageAlt: 'VMware page composer',
      },
      'my-role': { body: placeholderBody },
      ...laterSections(pageComposer, 'VMware page composer'),
    },
  },
  {
    slug: 'employee-requested-move',
    company: 'vmware',
    product: 'employee requested move',
    title: 'Employee Requested Move',
    headline: 'Placeholder headline for the employee requested move case study.',
    summary: '[The product impact summary]',
    heroSrc: employeeMove,
    heroAlt: 'VMware employee requested move',
    sections: {
      context: { body: placeholderBody },
      problem: {
        body: placeholderBody,
        caption: 'Placeholder image',
        imageSrc: employeeMove,
        imageAlt: 'VMware employee requested move',
      },
      'my-role': { body: placeholderBody },
      ...laterSections(employeeMove, 'VMware employee requested move'),
    },
  },
  {
    slug: 'fantasy-football',
    company: 'tangocode',
    product: 'fantasy football predictor',
    title: 'Fantasy Football Predictor',
    headline: 'Placeholder headline for the fantasy football predictor case study.',
    summary: '[The product impact summary]',
    heroSrc: fantasyFootball,
    heroAlt: 'Fantasy football predictor',
    sections: {
      context: { body: placeholderBody },
      problem: {
        body: placeholderBody,
        caption: 'Placeholder image',
        imageSrc: fantasyFootball,
        imageAlt: 'Fantasy football predictor',
      },
      'my-role': { body: placeholderBody },
      ...laterSections(fantasyFootball, 'Fantasy football predictor'),
    },
  },
  {
    slug: 'mapscorps',
    company: 'tangocode',
    product: 'mapscorps',
    title: 'MapsCorps',
    headline: 'Placeholder headline for the MapsCorps case study.',
    summary: '[The product impact summary]',
    heroSrc: mapscorps,
    heroAlt: 'MapsCorps data collection app',
    sections: {
      context: { body: placeholderBody },
      problem: {
        body: placeholderBody,
        caption: 'Placeholder image',
        imageSrc: mapscorps,
        imageAlt: 'MapsCorps data collection app',
      },
      'my-role': { body: placeholderBody },
      ...laterSections(mapscorps, 'MapsCorps data collection app'),
    },
  },
]

export function caseStudyPath(slug) {
  return `/work/${slug}`
}

export function getCaseStudy(slug) {
  return caseStudies.find((study) => study.slug === slug) ?? null
}

export function getNextCaseStudy(slug) {
  const index = caseStudies.findIndex((study) => study.slug === slug)
  if (index < 0) return caseStudies[0]
  return caseStudies[(index + 1) % caseStudies.length]
}

export function getCaseStudyFromPath(pathname) {
  const match = pathname.match(/^\/work\/([^/]+)\/?$/)
  return match ? getCaseStudy(match[1]) : null
}
