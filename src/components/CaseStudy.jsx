import Header from './Header.jsx'
import { projects } from './SelectedWork.jsx'
import './CaseStudy.css'

const studies = Object.fromEntries(
  projects.map((project) => [project.caseStudyHref.slice(1), project]),
)

export function caseStudyFromHash(hash) {
  return studies[hash.replace(/^#/, '')] ?? null
}

export default function CaseStudy({ project }) {
  return (
    <main className="case-study">
      <Header tone="auto" />
      <section className="case-study__header">
        <p className="case-study__meta">
          {project.companyName} · {project.years}
        </p>
        <h1 className="case-study__title">{project.projectTitle}</h1>
      </section>
      <section className="case-study__content">
        <p className="case-study__role">
          {project.role} · {project.type}
        </p>
        <p className="case-study__body">{project.description}</p>
      </section>
    </main>
  )
}
