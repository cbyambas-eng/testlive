import logo from '../assets/makers-friends-logo.svg'
import './ComingSoon.css'

export default function ComingSoon() {
  return (
    <section className="coming-soon" aria-label="Coming soon">
      <p className="coming-soon__pill">COMING SOON</p>
      <div className="coming-soon__row">
        <img
          className="coming-soon__logo"
          src={logo}
          alt=""
          width="74"
          height="86"
        />
        <div className="coming-soon__text">
          <p className="coming-soon__name">Makers & Friends</p>
          <p className="coming-soon__title">Craft workshop</p>
        </div>
      </div>
    </section>
  )
}
