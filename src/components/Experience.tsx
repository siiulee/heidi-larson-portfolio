import { motion } from 'framer-motion'

interface ExperienceProps {
  id: string
}

const Experience = ({ id }: ExperienceProps) => {
  const experiences = [
    {
      title: 'Professor of Anthropology, Risk and Decision Science',
      institution: 'London School of Hygiene & Tropical Medicine',
      period: '2011 - Present',
      description: 'Leading research on vaccine confidence and health behavior'
    },
    {
      title: 'Founder & Director',
      institution: 'The Vaccine Confidence Project',
      period: '2015 - Present',
      description: 'Establishing global monitoring system for vaccine confidence'
    },
    {
      title: 'Senior Lecturer',
      institution: 'University of Cambridge',
      period: '2005 - 2011',
      description: 'Teaching and research in social anthropology'
    },
    {
      title: 'Research Fellow',
      institution: 'University of Edinburgh',
      period: '2002 - 2005',
      description: 'Early career research in health and risk perception'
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
          Experience
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-silver-300 text-center mb-12 max-w-2xl mx-auto font-sans"
        >
          A distinguished career spanning academia and global health leadership
        </motion.p>

        <div className="max-w-3xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative pl-8 border-l-2 border-teal-500/30 hover:border-teal-500 transition-colors"
            >
              <div className="absolute left-0 top-0 w-4 h-4 -translate-x-[9px] bg-teal-500 rounded-full" />
              <div className="bg-navy-800 p-6 rounded-xl border border-silver-200/10 hover:border-teal-500/30 transition-colors">
                <div className="text-teal-500 text-sm font-medium mb-2 font-sans">{exp.period}</div>
                <h3 className="text-xl font-semibold text-white mb-2 font-serif">{exp.title}</h3>
                <div className="text-silver-400 mb-3 font-sans">{exp.institution}</div>
                <p className="text-silver-300 font-sans">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
