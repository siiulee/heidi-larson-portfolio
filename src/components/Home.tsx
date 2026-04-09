import { motion } from 'framer-motion'
import { useState } from 'react'

interface HomeProps {
  id: string
}

const Home = ({ id }: HomeProps) => {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <section id={id} className="min-h-screen flex items-center justify-center pt-20 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-teal-500/20 to-navy-800 rounded-2xl overflow-hidden border border-silver-200/20">
                <img
                  src="https://www.tedmed.com/wp-content/uploads/2025/03/Heidi-Larson-List.jpg"
                  alt="Heidi Larson"
                  className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-navy-800 animate-pulse">
                    <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
              {/* Decorative elements */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute -bottom-4 -right-4 w-32 h-32 bg-teal-500/10 rounded-2xl -z-10"
              />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif"
            >
              Heidi Larson
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-teal-500 mb-6 font-sans"
            >
              Professor | Anthropologist | Vaccine Confidence Researcher
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg text-silver-300 leading-relaxed mb-8 font-sans"
            >
              Pioneering research in vaccine confidence and health behavior across 100+ countries.
              Leading the fight against vaccine misinformation and building trust in immunization programs worldwide.
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="grid grid-cols-3 gap-6"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-500 font-serif">100+</div>
                <div className="text-sm text-silver-400 font-sans">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-500 font-serif">20+</div>
                <div className="text-sm text-silver-400 font-sans">Years</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-500 font-serif">50+</div>
                <div className="text-sm text-silver-400 font-sans">Publications</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Home
