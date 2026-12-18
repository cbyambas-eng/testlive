import { useEffect, useRef, useState } from 'react'
import { createBeadEngine } from './beadEngine.js'
import { BEADS, drawSwatch } from './beads.js'
import './BeadToy.css'

/*
 * Make your own beaded jewelry: pick beads, they slide onto a thread and gather in the dip,
 * then tie it off into a bracelet and save a picture of it.
 *
 * hands (optional): [left, right], each { src, width, height, tip: [x, y], radius, arc? }
 * in the photo's own pixels. Without hands, the thread runs in from both edges of the stage.
 */

function readToken(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim()
}

function Swatch({ bead, onPick, disabled }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (canvasRef.current) drawSwatch(canvasRef.current, bead)
  }, [bead])

  return (
    <button
      type="button"
      className="bead-toy__swatch"
      aria-label={`add ${bead.name}`}
      title={bead.name}
      disabled={disabled}
      onClick={(event) => onPick(bead.id, event.currentTarget)}
    >
      <canvas ref={canvasRef} width="80" height="80" aria-hidden="true" />
    </button>
  )
}

function message({ count, tied, full }) {
  if (tied) return null
  if (full) return "that's a full strand. tie it off?"
  if (!count) return 'pick a bead, any bead'
  return count >= 4 ? 'ooh, pretty.' : 'keep going'
}

export default function BeadToy({ hands }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const engineRef = useRef(null)
  const dialogRef = useRef(null)
  const [status, setStatus] = useState({ count: 0, tied: false, full: false })
  const [picture, setPicture] = useState(null)

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return undefined
    const engine = createBeadEngine({
      stage,
      canvas,
      hands,
      reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      onChange: setStatus,
    })
    engineRef.current = engine
    /* the thread only moves while the stage is on screen */
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? engine.play() : engine.pause()))
    observer.observe(stage)
    return () => {
      observer.disconnect()
      engine.destroy()
      engineRef.current = null
    }
  }, [hands])

  const save = async () => {
    await document.fonts.ready
    const url = engineRef.current?.snapshot({
      background: readToken('--color-beads-bg'),
      ink: readToken('--color-text-primary'),
      muted: readToken('--color-text-muted'),
      display: readToken('--font-display'),
      body: readToken('--font-body'),
    })
    if (!url) return
    setPicture(url)
    dialogRef.current?.showModal()
  }

  const text = message(status)
  const { count, tied } = status

  return (
    <section className="bead-toy" id="beads" data-tone="dark" aria-labelledby="beads-title">
      <h2 className="bead-toy__title" id="beads-title">make your own beaded jewelry</h2>
      <div className="bead-toy__stage" ref={stageRef}>
        <canvas
          ref={canvasRef}
          className="bead-toy__canvas"
          role="img"
          aria-label="A thread dips across the stage. Beads you pick slide onto it and gather in the middle."
        />
      </div>
      <div className="bead-toy__controls">
        <p className={tied ? 'bead-toy__message is-done' : 'bead-toy__message'} aria-live="polite">
          {tied ? (
            <>ooh, pretty. come make the real thing at <a href="#makers">Makers &amp; Friends</a>, winter 2027</>
          ) : text}
        </p>
        <div className="bead-toy__tray">
          {BEADS.map((bead) => (
            <Swatch key={bead.id} bead={bead} disabled={tied} onPick={(id, el) => engineRef.current?.add(id, el)} />
          ))}
        </div>
        <div className="bead-toy__actions">
          <button type="button" className="bead-toy__button" disabled={!count || tied} onClick={() => engineRef.current?.undo()}>
            oops, undo
          </button>
          <button type="button" className="bead-toy__button" onClick={() => engineRef.current?.reset()}>
            start over
          </button>
          {tied ? (
            <button type="button" className="bead-toy__button bead-toy__button--primary" onClick={save}>
              save it
            </button>
          ) : (
            <button type="button" className="bead-toy__button bead-toy__button--primary" disabled={!count} onClick={() => engineRef.current?.tie()}>
              tie it
            </button>
          )}
        </div>
        <p className="bead-toy__count">{count ? `${count} bead${count === 1 ? '' : 's'}` : ''}</p>
      </div>
      <dialog className="bead-toy__sheet" ref={dialogRef} aria-label="Your bracelet">
        {picture ? <img className="bead-toy__picture" src={picture} alt="Your bracelet" /> : null}
        <div className="bead-toy__actions">
          <a className="bead-toy__button bead-toy__button--primary" href={picture ?? undefined} download="my-bracelet.png">
            download
          </a>
          <button type="button" className="bead-toy__button" onClick={() => dialogRef.current?.close()}>
            close
          </button>
        </div>
      </dialog>
    </section>
  )
}
