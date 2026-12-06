import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import NavTest from './components/NavTest.jsx'
import SelectedWork from './components/SelectedWork.jsx'

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return hash
}

export default function App() {
  const hash = useHash()
  const test = hash === '#nav-test'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [test])

  return (
    <>
      <div className="header-sentinel" data-header-sentinel="" aria-hidden="true" />
      <Header pageKey={test ? 'nav-test' : 'home'} />
      {test ? (
        <NavTest />
      ) : (
        <>
          <Hero />
          <SelectedWork />
        </>
      )}
    </>
  )
}
