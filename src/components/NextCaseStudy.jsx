import { useState } from 'react'
import Button from './Button.jsx'
import { caseStudyPath } from '../data/caseStudies.js'
import './NextCaseStudy.css'

function readToken(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

export default function NextCaseStudy({ study }) {
  const label = `${study.company} ${study.product}`
  const [buttonColors] = useState(() => ({
    text: readToken('--color-case-button-text'),
    line: readToken('--color-case-button-border'),
  }))

  return (
    <section className="case-next" data-tone="light" aria-labelledby="case-next-title">
      <div className="case-next__bar">
        <div className="case-next__copy">
          <p className="case-next__kicker">Next case study</p>
          <p className="case-next__title" id="case-next-title">
            {label}
          </p>
        </div>
        <Button
          href={caseStudyPath(study.slug)}
          textColor={buttonColors.text || undefined}
          lineColor={buttonColors.line || undefined}
          baseColor={buttonColors.line || undefined}
        >
          Read case study
        </Button>
      </div>
    </section>
  )
}
