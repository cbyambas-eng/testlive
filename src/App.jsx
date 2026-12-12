import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import SelectedWork from './components/SelectedWork.jsx'

export default function App() {
  return (
    <>
      <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
      <Header />
      <Hero />
      <SelectedWork />
    </>
  )
}
