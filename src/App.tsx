import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Home from './components/Home'
import Stats from './components/Stats'
import Expertise from './components/Expertise'
import Experience from './components/Experience'
import StuckBook from './components/StuckBook'
import Publications from './components/Publications'
import Awards from './components/Awards'
import Footer from './components/Footer'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const sections = ['home', 'stats', 'expertise', 'experience', 'stuck', 'publications', 'awards']
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -80% 0px',
      threshold: 0
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId)
      if (element) {
        observer.observe(element)
      }
    })

    // Scroll progress
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrollTop / docHeight) * 100
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      sections.forEach((sectionId) => {
        const element = document.getElementById(sectionId)
        if (element) {
          observer.unobserve(element)
        }
      })
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="bg-navy-900 min-h-screen text-silver-100">
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-teal-500 to-teal-400 z-[60] transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      
      <Navigation 
        activeSection={activeSection} 
        setActiveSection={setActiveSection}
      />
      
      <main>
        <Home id="home" />
        <Stats id="stats" />
        <Expertise id="expertise" />
        <Experience id="experience" />
        <StuckBook id="stuck" />
        <Publications id="publications" />
        <Awards id="awards" />
      </main>
      <Footer />
    </div>
  )
}

export default App
