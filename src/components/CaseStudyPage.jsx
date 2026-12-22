import { CASE_STUDY_SECTIONS, getNextCaseStudy } from '../data/caseStudies.js'
import CaseStudyHero from './CaseStudyHero.jsx'
import CaseStudyNav from './CaseStudyNav.jsx'
import Header from './Header.jsx'
import NextCaseStudy from './NextCaseStudy.jsx'
import './CaseStudyPage.css'

function CaseStudyFigure({ caption, imageSrc, imageAlt }) {
  if (!imageSrc) return null

  return (
    <figure className="case-study__figure">
      {caption ? <figcaption className="case-study__caption">{caption}</figcaption> : null}
      <img className="case-study__image" src={imageSrc} alt={imageAlt || ''} />
    </figure>
  )
}

function CaseStudySection({ section, content }) {
  const split = Boolean(content.imageSrc) && section.id === 'problem'

  return (
    <section
      className={split ? 'case-study__section case-study__section--split' : 'case-study__section'}
      id={section.id}
      aria-labelledby={`${section.id}-title`}
    >
      <div className="case-study__section-copy">
        <h2 className="case-study__section-title" id={`${section.id}-title`}>
          {section.label}
        </h2>
        <p className="case-study__section-body">{content.body}</p>
      </div>
      {split ? (
        <CaseStudyFigure
          caption={content.caption}
          imageSrc={content.imageSrc}
          imageAlt={content.imageAlt}
        />
      ) : null}
      {content.placeholder ? <div className="case-study__placeholder">case study content</div> : null}
      {!split && content.imageSrc ? (
        <CaseStudyFigure
          caption={content.caption}
          imageSrc={content.imageSrc}
          imageAlt={content.imageAlt}
        />
      ) : null}
    </section>
  )
}

export default function CaseStudyPage({ study }) {
  const nextStudy = getNextCaseStudy(study.slug)

  return (
    <>
      <div className="case-study">
        <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
        <Header
          presence="shown"
          homeHref="/"
          contactHref="/#contact"
          workHref="/#about"
          showWork
        />
        <CaseStudyHero
          headline={study.headline}
          summary={study.summary}
          heroSrc={study.heroSrc}
          heroAlt={study.heroAlt}
        />
        <section className="case-study__body" data-tone="light" aria-label="Case study">
          <div className="case-study__main">
            <header className="case-study__intro">
              <p className="case-study__company">{study.company}</p>
              <h2 className="case-study__title">{study.title}</h2>
            </header>
            {CASE_STUDY_SECTIONS.map((section) => (
              <CaseStudySection
                key={section.id}
                section={section}
                content={study.sections[section.id]}
              />
            ))}
          </div>
          <CaseStudyNav />
        </section>
        <NextCaseStudy study={nextStudy} />
      </div>
    </>
  )
}
