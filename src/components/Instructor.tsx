'use client'

import { motion } from 'framer-motion'
import { siteContent } from '@/data/content'

export default function Instructor() {
  const { instructor } = siteContent

  return (
    <section id="predavac" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">O predavaču</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-square max-w-sm mx-auto rounded-3xl bg-gradient-to-br from-surface-card to-surface-elevated border border-white/10 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent/40 to-accent-dark/60 flex items-center justify-center">
                <span className="text-5xl font-bold text-white">MN</span>
              </div>
            </div>
            {/* Decorative glow */}
            <div className="absolute inset-0 rounded-3xl bg-accent/5 blur-2xl -z-10" />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{instructor.name}</h3>
              <p className="text-accent-light font-medium">{instructor.title}</p>
            </div>

            <p className="text-gray-300 leading-relaxed text-lg">{instructor.bio}</p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {instructor.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center p-4 rounded-xl bg-surface-card border border-white/10 text-center"
                >
                  <span className="text-2xl font-bold text-accent">{stat.value}</span>
                  <span className="text-xs text-gray-400 mt-1">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
