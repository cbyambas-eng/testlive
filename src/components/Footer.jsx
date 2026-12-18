import jojiName from '../assets/footer/joji-name.svg'
import jojiStipple from '../assets/footer/joji-stipple.png'
import tunaName from '../assets/footer/tuna-name.svg'
import tunaStipple from '../assets/footer/tuna-stipple.png'
import { useReveal } from './Reveal.jsx'
import './Footer.css'

export default function Footer() {
  const reveal = useReveal()

  return (
    <footer ref={reveal.ref} className={`site-footer ${reveal.className}`}>
      <div className="site-footer__pets reveal__line" style={{ '--line': 0 }} aria-hidden="true">
        <div className="site-footer__pet site-footer__pet--joji">
          <div className="site-footer__frame">
            <div className="site-footer__crop">
              <img src={jojiStipple} alt="" />
            </div>
          </div>
          <img className="site-footer__name" src={jojiName} alt="" />
        </div>
        <div className="site-footer__pet site-footer__pet--tuna">
          <div className="site-footer__frame">
            <div className="site-footer__crop">
              <img src={tunaStipple} alt="" />
            </div>
          </div>
          <img className="site-footer__name" src={tunaName} alt="" />
        </div>
      </div>
      <p className="site-footer__note reveal__line" style={{ '--line': 1 }}>
        made in new york with Joji and Tuna Jr supervising
      </p>
    </footer>
  )
}
