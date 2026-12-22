import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import SpecularButton from './SpecularButton.jsx'
import './ProjectCard.css'

function readToken(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function readRatio(name, fallback) {
  const value = parseFloat(readToken(name))
  return Number.isFinite(value) ? value : fallback
}

function readMillis(name, fallback) {
  const raw = readToken(name)
  if (raw.endsWith('ms')) return parseFloat(raw)
  if (raw.endsWith('s')) return parseFloat(raw) * 1000
  return fallback
}

function Headline({ parts }) {
  return parts.map((part) => (
    part.strong
      ? <strong key={part.text}>{part.text}</strong>
      : <span key={part.text}>{part.text}</span>
  ))
}

function Arrow() {
  return (
    <svg className="project-card__arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path
        d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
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
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [buttonColors] = useState(() => ({
    text: readToken('--color-case-button-text'),
    line: readToken('--color-case-button-border'),
  }))

  useEffect(() => {
    const card = cardRef.current
    const video = videoRef.current
    if (!card || !video) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const arriveAt = readRatio('--motion-card-arrive-ratio', 0.2)
    const playDelay = readMillis('--motion-card-play-delay', 900)
    let hasArrived = false
    let onScreen = false
    let started = false
    let playTimer = 0

    const syncPlayback = () => {
      if (!started) return
      if (onScreen) {
        const playPromise = video.play()
        if (playPromise) {
          playPromise.then(() => {
            if (!onScreen) video.pause()
          }).catch(() => {})
        }
      } else {
        video.pause()
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      if (!hasArrived && entry.intersectionRatio >= arriveAt) {
        hasArrived = true
        card.classList.add('is-arrived')
        video.preload = 'auto'
        video.load()
        playTimer = window.setTimeout(() => {
          started = true
          card.classList.add('is-started')
          syncPlayback()
        }, playDelay)
      }
      syncPlayback()
    }, { threshold: arriveAt > 0 ? [0, arriveAt] : [0] })

    observer.observe(card)
    return () => {
      observer.disconnect()
      window.clearTimeout(playTimer)
      video.pause()
    }
  }, [mediaSrc])

  return (
    <article
      ref={cardRef}
      className="project-card"
      id={caseStudyHref?.startsWith('#') ? caseStudyHref.slice(1) : undefined}
    >
      <div className="project-card__copy">
        <div className="project-card__body">
          <p className="project-card__label project-card__line project-card__line--1">
            <span>{company}</span>
            <span className="project-card__dot" aria-hidden="true" />
            <span>{product}</span>
          </p>
          <h3 className="project-card__title project-card__line project-card__line--2">
            <Headline parts={headline} />
          </h3>
        </div>
        <div className="project-card__line project-card__line--3">
          <Button
            href={caseStudyHref}
            textColor={buttonColors.text || undefined}
            lineColor={buttonColors.line || undefined}
            baseColor={buttonColors.line || undefined}
          >
            Read case study
            <Arrow />
          </Button>
        </div>
      </div>
      <div className="project-card__media">
        <SpecularButton
          href={caseStudyHref}
          className="project-card__shine"
          radius={6}
          size="sm"
          tone="dark"
          textColor={buttonColors.text || undefined}
          lineColor={buttonColors.line || undefined}
          baseColor={buttonColors.line || undefined}
          thickness={1.5}
          glow={0.5}
          spill={1}
          baseOpacity={0}
          idleIntensity={0}
          shineSize={3}
          shineFade={9}
          proximity={140}
          aria-label={`Read the ${mediaLabel} case study`}
        >
          <div className="project-card__zoom">
            <video
              ref={videoRef}
              className="project-card__video"
              src={mediaSrc}
              poster={posterSrc}
              preload="none"
              loop
              muted
              playsInline
            />
          </div>
        </SpecularButton>
      </div>
    </article>
  )
}
