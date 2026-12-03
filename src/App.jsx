import { useEffect, useState } from 'react'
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

  useEffect(() => {
    if (hash === '#nav-test') window.scrollTo(0, 0)
  }, [hash])

  if (hash === '#nav-test') return <NavTest />

  return (
    <>
      <Hero />
      <SelectedWork />
    </>
  )
}
