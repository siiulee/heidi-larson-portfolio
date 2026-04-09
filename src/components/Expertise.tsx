import { motion } from 'framer-motion'

interface ExpertiseProps {
  id: string
}

const Expertise = ({ id }: ExpertiseProps) => {
  const expertiseAreas = [
    {
      title: 'Vaccine Confidence',
      description: 'Global research on vaccine acceptance and hesitancy patterns',
      icon: '💉'
    },
    {
      title: 'Health Communication',
      description: 'Strategies for effective health messaging and community engagement',
      icon: '📢'
    },
    {
      title: 'Social Anthropology',
      description: 'Understanding cultural contexts of health behavior',
      icon: '🌍'
    },
    {
      title: 'Risk Perception',
      description: 'Analysis of how communities perceive health risks',
      icon: '📊'
    },
    {
      title: 'Policy Advisory',
      description: 'Guiding governments and organizations on immunization strategies',
      icon: '🏛️'
    },
    {
      title: 'Misinformation Combat',
      description: 'Developing tools to counter vaccine misinformation',
      icon: '🛡️'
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
          Expertise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-silver-300 text-center mb-12 max-w-2xl mx-auto font-sans"
        >
          Decades of research across multiple disciplines focused on building trust in immunization
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-navy-900 p-6 rounded-xl border border-silver-200/10 hover:border-teal-500/30 transition-colors"
            >
              <div className="text-4xl mb-4">{area.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-serif">{area.title}</h3>
              <p className="text-silver-300 font-sans">{area.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Expertise
