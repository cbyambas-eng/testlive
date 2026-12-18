import logo from '../assets/makers/logo.svg'
import bloom from '../assets/makers/dandelion-flower.png'
import hand from '../assets/makers/hand.png'
import leaf from '../assets/makers/stipple-flower.png'
import { useReveal } from './Reveal.jsx'
import './MakersFriends.css'

const tags = ['Coding website', 'Building brand', 'Opening winter 2027']

export default function MakersFriends() {
  const reveal = useReveal()

  return (
    <section className="makers" id="makers" data-tone="dark" aria-labelledby="makers-title">
      <div className="makers__row">
        <div className="makers__art" aria-hidden="true">
          <div className="makers__slot makers__slot--leaf">
            <img src={leaf} alt="" />
          </div>
          <div className="makers__slot makers__slot--bloom">
            <img src={bloom} alt="" />
          </div>
          <div className="makers__slot makers__slot--hand">
            <img src={hand} alt="" />
          </div>
        </div>
        <div ref={reveal.ref} className={`makers__copy ${reveal.className}`}>
          <h2 className="makers__title reveal__line" id="makers-title" style={{ '--line': 0 }}>
            <img
              className="makers__logo"
              src={logo}
              alt="Makers & Friends"
              width="193"
              height="118"
            />
          </h2>
          <div className="makers__details">
            <p className="makers__body reveal__line" style={{ '--line': 1 }}>
              I love making things, so naturally I&apos;m starting a craft workshop. My old roommate and I are building Makers & Friends, a place to gather and make things together &lt;3
            </p>
            <ul className="makers__tags reveal__line" style={{ '--line': 2 }}>
              {tags.map((tag) => (
                <li className="makers__tag" key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
