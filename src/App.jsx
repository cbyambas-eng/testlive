import { useEffect, useState } from 'react'
import CaseStudy, { caseStudyFromHash } from './components/CaseStudy.jsx'
import Hero from './components/Hero.jsx'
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
  const project = caseStudyFromHash(hash)

  useEffect(() => {
    if (project) window.scrollTo(0, 0)
  }, [project])

  if (project) return <CaseStudy project={project} />

  return (
    <>
      <Hero />
      <SelectedWork />
    </>
  )
}
