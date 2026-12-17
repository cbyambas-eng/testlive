import logo from '../assets/makers-friends-logo.svg'
import { useReveal } from './Reveal.jsx'
import './ComingSoon.css'

export default function ComingSoon() {
  const reveal = useReveal()

  return (
    <section ref={reveal.ref} className={`coming-soon ${reveal.className}`} aria-label="Coming soon">
      <p className="coming-soon__pill reveal__line" style={{ '--line': 0 }}>COMING SOON</p>
      <div className="coming-soon__row">
        <img
          className="coming-soon__logo"
          src={logo}
          alt=""
          width="74"
          height="86"
        />
        <div className="coming-soon__text">
          <p className="coming-soon__name reveal__line" style={{ '--line': 1 }}>Makers & Friends</p>
          <p className="coming-soon__title reveal__line" style={{ '--line': 2 }}>Craft workshop</p>
        </div>
      </div>
    </section>
  )
}
