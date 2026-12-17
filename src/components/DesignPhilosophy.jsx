import StippleDrift from './StippleDrift.jsx'
import { useReveal } from './Reveal.jsx'
import './DesignPhilosophy.css'

export default function DesignPhilosophy() {
  const reveal = useReveal()

  return (
    <section
      className="philosophy"
      id="philosophy"
      data-tone="dark"
      aria-labelledby="philosophy-title"
    >
      <div className="philosophy__stage">
        <div className="philosophy__art">
          <StippleDrift />
        </div>
        <div ref={reveal.ref} className={`philosophy__copy ${reveal.className}`}>
          <h2 className="philosophy__kicker reveal__line" id="philosophy-title" style={{ '--line': 0 }}>
            ai reshapes my design approach
          </h2>
          <p className="philosophy__line reveal__line" style={{ '--line': 1 }}>
            building a product is a loop of imagining, judging, revising and approving.
          </p>
          <p className="philosophy__line reveal__line" style={{ '--line': 2 }}>
            AI tools can only make the building process faster, but in the end your taste and experience can prompt a great experience.
          </p>
        </div>
      </div>
    </section>
  )
}
