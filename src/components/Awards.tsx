import { motion } from 'framer-motion'

interface AwardsProps {
  id: string
}

const Awards = ({ id }: AwardsProps) => {
  const awards = [
    {
      title: 'Order of the British Empire (OBE)',
      year: '2021',
      description: 'For services to global health during the COVID-19 pandemic',
      icon: '🎖️'
    },
    {
      title: 'Edinburgh Medal',
      year: '2022',
      description: 'For distinguished contribution to the health of humanity',
      icon: '🏅'
    },
    {
      title: 'WHO Director-General\'s Special Recognition Award',
      year: '2020',
      description: 'For outstanding leadership in vaccine confidence research',
      icon: '🌟'
    },
    {
      title: 'Royal Society Wolfson Research Merit Award',
      year: '2019',
      description: 'For outstanding contributions to vaccine confidence research',
      icon: '🏆'
    }
  ]

  return (
    <section id={id} className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4 text-center font-serif"
        >
          Awards & Recognition
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-silver-300 text-center mb-12 max-w-2xl mx-auto font-sans"
        >
          Honored for contributions to global health and vaccine confidence
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                boxShadow: '0 20px 40px rgba(19, 78, 74, 0.2)',
                transition: { duration: 0.2 } 
              }}
              className="bg-navy-800 p-6 rounded-xl border border-silver-200/10 hover:border-teal-500/50 transition-all"
            >
              <div className="text-5xl mb-4">{award.icon}</div>
              <div className="text-teal-500 text-sm font-medium mb-2 font-sans">{award.year}</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-serif">{award.title}</h3>
              <p className="text-silver-300 font-sans">{award.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Awards
