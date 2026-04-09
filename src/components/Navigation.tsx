import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavigationProps {
  activeSection: string
  setActiveSection: (section: string) => void
}

const Navigation = ({ activeSection, setActiveSection }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const sections = [
    { id: 'home', label: 'Home' },
    { id: 'stats', label: 'Impact' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'experience', label: 'Experience' },
    { id: 'stuck', label: 'Book' },
    { id: 'publications', label: 'Publications' },
    { id: 'awards', label: 'Awards' },
  ]

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId)
    setIsMobileMenuOpen(false)
    
    // Scroll to section
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, sectionId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleSectionClick(sectionId)
    }
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-navy-900/95 backdrop-blur-sm z-50 border-b border-silver-200/10"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-2xl font-bold text-white font-serif"
            tabIndex={0}
            role="banner"
          >
            Heidi Larson
          </motion.h1>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8" role="menubar">
            {sections.map((section) => (
              <motion.button
                key={section.id}
                onClick={() => handleSectionClick(section.id)}
                onKeyDown={(e) => handleKeyDown(e, section.id)}
                className={`text-sm font-medium transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 focus:ring-offset-navy-900 rounded px-2 py-1 ${
                  activeSection === section.id
                    ? 'text-teal-500'
                    : 'text-silver-300 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                role="menuitem"
                aria-current={activeSection === section.id ? 'page' : undefined}
                tabIndex={0}
              >
                {section.label}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-teal-500 rounded p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              {isMobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-navy-800 border-t border-silver-200/10"
            id="mobile-menu"
            role="menu"
          >
            <div className="px-6 py-4 space-y-4">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  onClick={() => handleSectionClick(section.id)}
                  onKeyDown={(e) => handleKeyDown(e, section.id)}
                  className={`block w-full text-left text-sm font-medium transition-colors font-sans focus:outline-none focus:ring-2 focus:ring-teal-500 rounded px-2 py-1 ${
                    activeSection === section.id
                      ? 'text-teal-500'
                      : 'text-silver-300 hover:text-white'
                  }`}
                  whileHover={{ x: 5 }}
                  role="menuitem"
                  aria-current={activeSection === section.id ? 'page' : undefined}
                  tabIndex={0}
                >
                  {section.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navigation
