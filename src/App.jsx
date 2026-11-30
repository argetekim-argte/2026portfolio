import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Resume from './components/Resume'

// "#resume" and "#achievements" open the CV page; every other link stays on the home page.
const resumeHashes = ['#resume', '#achievements']
const getPage = () => (resumeHashes.includes(window.location.hash) ? 'resume' : 'home')

function App() {
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    const onHashChange = () => setPage(getPage())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // After switching pages, scroll to the section in the link (or the top).
  useEffect(() => {
    const target = document.querySelector(window.location.hash || 'body')
    if (target && window.location.hash !== '#about') target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [page])

  return (
    <>
      <Header />
      {page === 'resume' ? (
        <Resume />
      ) : (
        <>
          <Hero />
          <Skills />
          <Projects />
          <Contact />
        </>
      )}
      <Footer />
    </>
  )
}

export default App
