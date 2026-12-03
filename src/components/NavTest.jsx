import Header from './Header.jsx'
import './NavTest.css'

export default function NavTest() {
  return (
    <main className="nav-test">
      <div className="nav-test__sentinel" data-nav-sentinel="" aria-hidden="true" />
      <Header tone="auto" />
      <section className="nav-test__block nav-test__block--light" data-nav-tone="light">
        <h1>Light</h1>
        <p>Nav text stays dark here, before the bar and after it.</p>
      </section>
      <section className="nav-test__block nav-test__block--dark" data-nav-tone="dark">
        <h1>Dark</h1>
        <p>Nav text switches back to light over this block.</p>
      </section>
      <section className="nav-test__block nav-test__block--light" data-nav-tone="light">
        <h1>Light again</h1>
        <p>Nav text turns dark once more.</p>
      </section>
    </main>
  )
}
