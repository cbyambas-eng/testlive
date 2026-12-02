import logoMark from '../assets/logo-mark.svg'
import Button from './Button.jsx'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <a className="header__brand" href="#top">
        <img className="header__mark" src={logoMark} alt="" width="27" height="27" />
        <span className="header__wordmark">chuka.design</span>
      </a>
      <nav className="header__nav" aria-label="Primary">
        <a className="header__link" href="#about">
          about
        </a>
        <a
          className="header__link"
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noreferrer"
        >
          linkedin
        </a>
        <a className="header__link" href="#resume">
          resume
        </a>
        <Button href="#contact">contact</Button>
      </nav>
    </header>
  )
}
