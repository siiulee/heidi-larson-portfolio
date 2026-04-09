import { motion } from 'framer-motion'

interface PublicationsProps {
  id: string
}

const Publications = ({ id }: PublicationsProps) => {
  const publications = [
    {
      title: 'Stuck: How Vaccine Rumors Start – and Why They Won\'t Go Away',
      type: 'Book',
      year: '2020',
      journal: 'Oxford University Press',
      description: 'An in-depth analysis of vaccine rumors and their impact on public health'
    },
    {
      title: 'The State of Vaccine Confidence 2016: Global Insights',
      type: 'Report',
      year: '2016',
      journal: 'The Lancet',
      description: 'Global survey on vaccine confidence across 67 countries'
    },
    {
      title: 'Measuring Vaccine Confidence: Analysis of a systematic review',
      type: 'Research Paper',
      year: '2018',
      journal: 'Vaccine',
      description: 'Systematic review of vaccine confidence measurement tools'
    },
    {
      title: 'Understanding vaccine hesitancy: The role of trust and social networks',
      type: 'Research Paper',
      year: '2019',
      journal: 'Social Science & Medicine',
      description: 'Analysis of social factors influencing vaccine acceptance'
    }
  ]

  return (
    <section id={id} className="min-h-screen py-20 bg-navy-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4 text-center font-serif"
        >
          Publications
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-silver-300 text-center mb-12 max-w-2xl mx-auto font-sans"
        >
          Contributing to the scientific understanding of vaccine confidence worldwide
        </motion.p>

        <div className="space-y-6 max-w-4xl mx-auto">
          {publications.map((pub, index) => (
            <motion.div
              key={pub.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
              className="bg-navy-900 p-6 rounded-xl border border-silver-200/10 hover:border-teal-500/30 transition-all cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-teal-500/20 text-teal-500 text-xs font-medium rounded-full font-sans">
                      {pub.type}
                    </span>
                    <span className="text-silver-400 text-sm font-sans">{pub.year}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 font-serif">{pub.title}</h3>
                  <div className="text-silver-400 text-sm mb-2 font-sans">{pub.journal}</div>
                  <p className="text-silver-300 font-sans">{pub.description}</p>
                </div>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="text-teal-500 flex-shrink-0"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Publications
