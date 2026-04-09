import { motion } from 'framer-motion'
import { useState } from 'react'

interface StuckBookProps {
  id: string
}

const StuckBook = ({ id }: StuckBookProps) => {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <section id={id} className="py-20 bg-navy-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Book Cover */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 flex justify-center lg:justify-start"
          >
            <div className="relative max-w-sm w-full">
              <div className="aspect-[3/4] bg-gradient-to-br from-teal-500/30 to-navy-800 rounded-lg shadow-2xl border border-silver-200/20 flex items-center justify-center overflow-hidden">
                {/* Image placeholder - replace with actual image */}
                <img
                  src="https://m.media-amazon.com/images/I/612kFlB4YLL._AC_UF1000,1000_QL80_.jpg"
                  alt="Stuck: How Vaccine Rumors Start Book Cover"
                  className={`w-full h-full object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                  onError={(e) => {
                    // Fallback to text if image not found
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = `
                      <div class="text-center p-8">
                        <div class="text-6xl mb-4">📚</div>
                        <h3 class="text-3xl font-bold text-white mb-2 font-serif">STUCK</h3>
                        <p class="text-teal-500 font-sans">How Vaccine Rumors Start – and Why They Won't Go Away</p>
                        <div class="mt-4 text-silver-400 text-sm font-sans">Oxford University Press</div>
                      </div>
                    `;
                  }}
                />
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-navy-800 animate-pulse">
                    <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
              {/* Decorative quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute -bottom-4 -right-4 bg-teal-500 p-4 rounded-lg shadow-xl hidden sm:block"
              >
                <p className="text-white font-serif italic text-sm">
                  "A groundbreaking analysis"
                </p>
                <p className="text-teal-100 text-xs mt-1 font-sans">— The Lancet</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Book Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-6"
            >
              <span className="px-4 py-2 bg-teal-500/20 text-teal-500 text-sm font-medium rounded-full font-sans">
                Featured Publication
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif"
            >
              Stuck: How Vaccine Rumors Start
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-silver-300 mb-6 leading-relaxed font-sans"
            >
              Based on two decades of research across the globe, this book explores why vaccine rumors persist and how they impact public health. Drawing from anthropology, psychology, and public health, it provides actionable insights for building vaccine confidence.
            </motion.p>

            <motion.blockquote
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="border-l-4 border-teal-500 pl-6 mb-6"
            >
              <p className="text-xl text-white italic font-serif mb-2">
                "Understanding rumors is the first step to building trust in vaccines."
              </p>
              <cite className="text-silver-400 font-sans not-italic">— Heidi Larson</cite>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <a
                href="#"
                className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-colors font-sans"
              >
                <span>Learn More</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default StuckBook
