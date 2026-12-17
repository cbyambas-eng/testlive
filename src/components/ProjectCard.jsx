import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import { useReveal } from './Reveal.jsx'
import './ProjectCard.css'

function ProjectScreen({ kind, src, imageAlt }) {
  const [failed, setFailed] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const playPromise = video.play()
        if (playPromise) playPromise.catch(() => {})
      } else {
        video.pause()
      }
    })

    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  if (kind === 'video' && src) {
    return (
      <video
        ref={videoRef}
        className="project-card__image"
        src={src}
        preload="none"
        loop
        muted
        playsInline
        aria-label={imageAlt || undefined}
      />
    )
  }

  if (kind === 'image' && src && !failed) {
    return (
      <img
        className="project-card__image"
        src={src}
        alt={imageAlt || ''}
        onError={() => setFailed(true)}
      />
    )
  }

  return (
    <div
      className="project-card__placeholder"
      role="img"
      aria-label={imageAlt || 'Project preview coming soon'}
    />
  )
}

function DesktopFrame({ kind, src, imageAlt }) {
  return (
    <div className="project-card__frame">
      <div className="project-card__bezel" aria-hidden="true" />
      <div className="project-card__screen">
        <ProjectScreen kind={kind} src={src} imageAlt={imageAlt} />
      </div>
    </div>
  )
}

function PhoneRow({ kind, src, imageAlt }) {
  return (
    <div className="project-card__phones">
      {[0, 1, 2].map((index) => (
        <div className="project-card__phone" key={index}>
          <div className="project-card__phone-screen">
            <ProjectScreen kind={kind} src={src} imageAlt={imageAlt} />
          </div>
          <span className="project-card__notch" aria-hidden="true" />
        </div>
      ))}
    </div>
  )
}

function HandsetStage({ kind, src, imageAlt }) {
  return (
    <div className="project-card__stage">
      <div className="project-card__handset project-card__handset--right">
        <div className="project-card__phone-screen">
          <ProjectScreen kind={kind} src={src} imageAlt={imageAlt} />
        </div>
      </div>
      <div className="project-card__handset project-card__handset--left">
        <div className="project-card__phone-screen">
          <ProjectScreen kind={kind} src={src} imageAlt={imageAlt} />
        </div>
      </div>
    </div>
  )
}

export default function ProjectCard({
  role,
  type,
  years,
  panelColor,
  companyName,
  projectTitle,
  description,
  imageSrc,
  imageAlt,
  mediaType,
  mediaSrc,
  caseStudyHref,
  frame = 'desktop',
}) {
  const segments = [role, type, years]
  const src = mediaSrc || imageSrc
  const kind = mediaType || (imageSrc ? 'image' : undefined)
  const screen = { kind, src, imageAlt }
  const reveal = useReveal()

  return (
    <article
      className={`project-card project-card--${frame}`}
      id={caseStudyHref ? caseStudyHref.replace('#', '') : undefined}
      style={{ '--project-panel': panelColor }}
    >
      <div ref={reveal.ref} className={`project-card__copy ${reveal.className}`}>
        <p className="project-card__pill reveal__line" style={{ '--line': 0 }}>
          {segments.map((segment, index) => (
            <span className="project-card__segment" key={segment}>
              {index > 0 ? <span className="project-card__dot" aria-hidden="true" /> : null}
              {segment}
            </span>
          ))}
        </p>
        <div className="project-card__group">
          <div className="project-card__heading">
            <p className="project-card__company reveal__line" style={{ '--line': 1 }}>{companyName}</p>
            <h3 className="project-card__title reveal__line" style={{ '--line': 2 }}>{projectTitle}</h3>
          </div>
          <p className="project-card__description reveal__line" style={{ '--line': 3 }}>{description}</p>
        </div>
        <Button href={caseStudyHref}>Read case study</Button>
      </div>
      <div className="project-card__media">
        {frame === 'phones' ? (
          <PhoneRow {...screen} />
        ) : frame === 'handsets' ? (
          <HandsetStage {...screen} />
        ) : (
          <DesktopFrame {...screen} />
        )}
      </div>
    </article>
  )
}
