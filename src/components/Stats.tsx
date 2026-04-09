import { useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface StatsProps {
  id: string
}

const Stats = ({ id }: StatsProps) => {
  const [counts, setCounts] = useState({ countries: 0, years: 0, publications: 0, countriesReached: 0 })
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const animateCount = (target: number, duration: number) => {
        let start = 0
        const increment = target / (duration / 16)
        const timer = setInterval(() => {
          start += increment
          if (start >= target) {
            setCounts(prev => ({ ...prev, [duration === 2000 ? 'countries' : duration === 1500 ? 'years' : duration === 1800 ? 'publications' : 'countriesReached']: target }))
            clearInterval(timer)
          } else {
            setCounts(prev => ({ ...prev, [duration === 2000 ? 'countries' : duration === 1500 ? 'years' : duration === 1800 ? 'publications' : 'countriesReached']: Math.floor(start) }))
          }
        }, 16)
        return timer
      }

      const timer1 = animateCount(100, 2000)
      const timer2 = animateCount(20, 1500)
      const timer3 = animateCount(50, 1800)
      const timer4 = animateCount(140, 2200)

      return () => {
        clearInterval(timer1)
        clearInterval(timer2)
        clearInterval(timer3)
        clearInterval(timer4)
      }
    }
  }, [isInView])

  const stats = [
    { value: counts.countries, label: 'Countries', suffix: '+' },
    { value: counts.years, label: 'Years Research', suffix: '+' },
    { value: counts.publications, label: 'Publications', suffix: '+' },
    { value: counts.countriesReached, label: 'Countries Reached', suffix: 'M' }
  ]

  return (
    <section id={id} className="py-20 bg-gradient-to-r from-navy-800 to-navy-900" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4 text-center font-serif"
        >
          Impact at Scale
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-silver-300 text-center mb-12 max-w-2xl mx-auto font-sans"
        >
          Measuring the global impact of vaccine confidence research
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.2 }
              }}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold text-teal-500 mb-2 font-serif">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-silver-300 font-sans">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
