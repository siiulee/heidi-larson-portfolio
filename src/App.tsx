import { useState } from 'react'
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

  return (
    <div className="bg-navy-900 min-h-screen text-silver-100">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} />
      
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
