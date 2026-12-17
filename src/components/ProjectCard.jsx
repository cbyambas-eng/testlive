import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import { useReveal } from './Reveal.jsx'
import './ProjectCard.css'

function readToken(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function CaseVideo({ src, poster, label }) {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const playPromise = video.play()
        if (playPromise) playPromise.catch(() => {})
      } else {
        video.pause()
      }
    }, { threshold: 0.4 })

    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  return (
    <video
      ref={videoRef}
      className="project-card__video"
      src={src}
      poster={poster}
      preload="none"
      loop
      muted
      playsInline
      aria-label={label}
    />
  )
}

function Headline({ parts }) {
  return parts.map((part) => (
    part.strong
      ? <strong key={part.text}>{part.text}</strong>
      : <span key={part.text}>{part.text}</span>
  ))
}

export default function ProjectCard({
  company,
  product,
  headline,
  mediaSrc,
  posterSrc,
  mediaLabel,
  caseStudyHref,
}) {
  const reveal = useReveal()
  const [buttonColors] = useState(() => ({
    text: readToken('--color-case-button-text'),
    line: readToken('--color-case-button-border'),
  }))

  return (
    <article
      className="project-card"
      id={caseStudyHref ? caseStudyHref.replace('#', '') : undefined}
    >
      <div ref={reveal.ref} className={`project-card__copy ${reveal.className}`}>
        <div className="project-card__body">
          <p className="project-card__label reveal__line" style={{ '--line': 0 }}>
            <span>{company}</span>
            <span className="project-card__dot" aria-hidden="true" />
            <span>{product}</span>
          </p>
          <h3 className="project-card__title reveal__line" style={{ '--line': 1 }}>
            <Headline parts={headline} />
          </h3>
        </div>
        <div className="reveal__line" style={{ '--line': 2 }}>
          <Button
            href={caseStudyHref}
            textColor={buttonColors.text || undefined}
            lineColor={buttonColors.line || undefined}
            baseColor={buttonColors.line || undefined}
          >
            Read case study
          </Button>
        </div>
      </div>
      <div className="project-card__media">
        <CaseVideo src={mediaSrc} poster={posterSrc} label={mediaLabel} />
      </div>
    </article>
  )
}
