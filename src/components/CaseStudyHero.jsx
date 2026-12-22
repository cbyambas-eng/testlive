import stippleLeft from '../assets/case-studies/layout/stipple-left.png'
import stippleRight from '../assets/case-studies/layout/stipple-right.png'
import './CaseStudyHero.css'

function Stipple({ src, side }) {
  return (
    <div className={`case-hero__stipple case-hero__stipple--${side}`} aria-hidden="true">
      <div className="case-hero__stipple-flip">
        <div className="case-hero__stipple-crop">
          <img src={src} alt="" />
        </div>
      </div>
    </div>
  )
}

export default function CaseStudyHero({ headline, summary, heroSrc, heroAlt }) {
  return (
    <section className="case-hero" data-tone="dark" aria-labelledby="case-hero-title">
      <div className="case-hero__stage">
        <Stipple src={stippleLeft} side="left" />
        <Stipple src={stippleRight} side="right" />
        <div className="case-hero__copy">
          <h1 className="case-hero__title" id="case-hero-title">
            {headline}
          </h1>
          <p className="case-hero__summary">{summary}</p>
        </div>
      </div>
      <div className="case-hero__band">
        <div className="case-hero__monitor">
          <div className="case-hero__bezel">
            <img className="case-hero__screen" src={heroSrc} alt={heroAlt} />
          </div>
        </div>
      </div>
    </section>
  )
}
