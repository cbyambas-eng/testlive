import { useLayoutEffect, useRef, useState } from 'react'
import './IntroSequence.css'

const GREETING = 'hey, i am chuka'
const PETAL_SRC = new URL('../assets/hero/petal-upper.png', import.meta.url).href
const FALL_MS = 5700
const FALL_EASE = 'cubic-bezier(0.33, 0.08, 0.35, 1)'

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export default function IntroSequence({ reduced = false, onReveal, onComplete, onSkip }) {
  const [play, setPlay] = useState(false)
  const [typed, setTyped] = useState(reduced ? GREETING : '')
  const petalRef = useRef(null)
  const stopRef = useRef(() => {})
  const onRevealRef = useRef(onReveal)
  const onCompleteRef = useRef(onComplete)
  const onSkipRef = useRef(onSkip)
  onRevealRef.current = onReveal
  onCompleteRef.current = onComplete
  onSkipRef.current = onSkip

  useLayoutEffect(() => {
    setPlay(true)
  }, [])

  useLayoutEffect(() => {
    if (!play) return undefined

    const root = document.documentElement
    const body = document.body
    const previousRoot = root.style.overflow
    const previousBody = body.style.overflow
    const previousPadding = body.style.paddingRight
    const scrollbarGap = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarGap > 0) body.style.paddingRight = `${scrollbarGap}px`

    const timers = []
    const motion = { current: null }
    let retryId = 0
    let stopped = false
    let lastRect = null
    const later = (ms, fn) => {
      const id = window.setTimeout(fn, ms)
      timers.push(id)
    }

    function stop(kind) {
      if (stopped) return
      stopped = true
      timers.forEach((id) => window.clearTimeout(id))
      window.clearInterval(retryId)
      motion.current?.cancel()
      if (kind === 'done') onCompleteRef.current()
      else onSkipRef.current()
    }
    stopRef.current = stop

    function measure() {
      const target = document.querySelector('.hero__petal-upper')
      if (!target) return null
      const rect = target.getBoundingClientRect()
      if (rect.width < 2 || rect.height < 2) return null
      return rect
    }

    function fallTo(rect) {
      const petal = petalRef.current
      if (!petal || !rect) return
      const startX = window.innerWidth * 0.24
      const startY = -rect.height * 1.35
      petal.style.width = `${rect.width}px`
      petal.style.height = `${rect.height}px`
      const frames = [
        { transform: `translate(${startX}px, ${startY}px) scale(1.35)` },
        { transform: `translate(${rect.left}px, ${rect.top}px) scale(1)` },
      ]
      if (motion.current && motion.current.playState !== 'idle') {
        motion.current.effect.setKeyframes(frames)
        return
      }
      motion.current = petal.animate(frames, {
        duration: FALL_MS,
        easing: FALL_EASE,
        fill: 'both',
      })
    }

    function retarget() {
      if (stopped || reduced) return
      const rect = measure()
      if (!rect) return
      if (
        lastRect
        && Math.abs(lastRect.left - rect.left) < 0.5
        && Math.abs(lastRect.top - rect.top) < 0.5
        && Math.abs(lastRect.width - rect.width) < 0.5
        && Math.abs(lastRect.height - rect.height) < 0.5
      ) return
      lastRect = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
      fallTo(rect)
    }

    if (!reduced) {
      retarget()
      if (!motion.current) {
        retryId = window.setInterval(() => {
          retarget()
          if (motion.current) window.clearInterval(retryId)
        }, 50)
        later(1000, () => window.clearInterval(retryId))
      }
      later(5400, () => {
        if (!stopped) onRevealRef.current('flora')
      })
      later(6000, () => {
        if (!stopped) onRevealRef.current('hand')
      })
      later(6600, () => {
        if (!stopped) onRevealRef.current('copy')
      })
      later(7500, () => stop('done'))
    } else {
      later(4200, () => stop('done'))
    }

    const stageObserver = new ResizeObserver(() => retarget())
    document.querySelectorAll('.header, .hero, .hero__stage').forEach((node) => {
      stageObserver.observe(node)
    })
    document.fonts.ready.then(() => retarget()).catch(() => {})
    let watchId = 0
    const watch = () => {
      if (stopped) return
      retarget()
      watchId = window.requestAnimationFrame(watch)
    }
    watchId = window.requestAnimationFrame(watch)
    const onResize = () => retarget()
    window.addEventListener('resize', onResize)

    function skip(event) {
      if (!event.isTrusted) return
      if (event.cancelable) event.preventDefault()
      stop('skip')
    }
    window.addEventListener('keydown', skip)
    window.addEventListener('wheel', skip, { passive: false })
    window.addEventListener('touchstart', skip, { passive: false })
    window.addEventListener('touchmove', skip, { passive: false })
    window.addEventListener('scroll', skip, { passive: true })

    let typeTimer = 0
    if (!reduced) {
      const startedAt = performance.now()
      const typeIn = async () => {
        try {
          await document.fonts.ready
        } catch {
          /* type with whatever font is available */
        }
        if (stopped) return
        const remaining = 450 - (performance.now() - startedAt)
        if (remaining > 0) await wait(remaining)
        if (stopped) return
        let count = 0
        const step = () => {
          if (stopped) return
          count += 1
          setTyped(GREETING.slice(0, count))
          if (count < GREETING.length) typeTimer = window.setTimeout(step, 120)
        }
        step()
      }
      typeIn()
    }

    return () => {
      stopped = true
      stopRef.current = () => {}
      timers.forEach((id) => window.clearTimeout(id))
      window.clearInterval(retryId)
      window.clearTimeout(typeTimer)
      motion.current?.cancel()
      window.cancelAnimationFrame(watchId)
      stageObserver.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('keydown', skip)
      window.removeEventListener('wheel', skip)
      window.removeEventListener('touchstart', skip)
      window.removeEventListener('touchmove', skip)
      window.removeEventListener('scroll', skip)
      root.style.overflow = previousRoot
      body.style.overflow = previousBody
      body.style.paddingRight = previousPadding
    }
  }, [play, reduced])

  return (
    <div
      className={play ? `intro intro--play${reduced ? ' intro--reduced' : ''}` : 'intro'}
      onClick={(event) => {
        if (!event.isTrusted) return
        stopRef.current('skip')
      }}
    >
      <div className="intro__shade" />
      <p className="intro__greeting">
        {typed}
        {reduced ? null : <span className="intro__caret" aria-hidden="true" />}
      </p>
      {reduced ? null : (
        <div className="intro__petal" ref={petalRef} aria-hidden="true">
          <div className="intro__petal-sway">
            <img src={PETAL_SRC} alt="" draggable="false" />
          </div>
        </div>
      )}
    </div>
  )
}
