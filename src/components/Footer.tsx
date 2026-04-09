import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-navy-900 border-t border-silver-200/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 font-serif">Heidi Larson</h3>
            <p className="text-silver-300 font-sans">
              Professor of Anthropology, Risk and Decision Science at London School of Hygiene & Tropical Medicine
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 font-serif">Connect</h4>
            <div className="space-y-2">
              <a href="https://www.linkedin.com/in/heidi-larson" target="_blank" rel="noopener noreferrer" className="block text-silver-300 hover:text-teal-500 transition-colors font-sans">LinkedIn</a>
              <a href="https://twitter.com/HeidiLarson" target="_blank" rel="noopener noreferrer" className="block text-silver-300 hover:text-teal-500 transition-colors font-sans">Twitter</a>
              <a href="https://scholar.google.com/citations?user=heidi-larson" target="_blank" rel="noopener noreferrer" className="block text-silver-300 hover:text-teal-500 transition-colors font-sans">Google Scholar</a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 font-serif">The Vaccine Confidence Project</h4>
            <p className="text-silver-300 font-sans">
              Building global monitoring systems for vaccine confidence and addressing misinformation
            </p>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-silver-200/10 pt-8 text-center"
        >
          <p className="text-silver-400 font-sans">
            © {new Date().getFullYear()} Heidi Larson. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
