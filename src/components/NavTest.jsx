import './NavTest.css'

export default function NavTest() {
  return (
    <main className="nav-test">
      <section className="nav-test__block nav-test__block--dark" data-tone="dark">
        <h1>Dark</h1>
      </section>
      <section className="nav-test__block nav-test__block--light" data-tone="light">
        <h1>Light</h1>
      </section>
    </main>
  )
}
