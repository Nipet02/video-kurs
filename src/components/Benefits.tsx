'use client'

import { motion } from 'framer-motion'
import { Zap, Monitor, Users, Award } from 'lucide-react'
import { siteContent } from '@/data/content'

const iconMap = {
  Zap,
  Monitor,
  Users,
  Award,
} as const

type IconName = keyof typeof iconMap

export default function Benefits() {
  const { benefits } = siteContent

  return (
    <section id="benefiti" className="py-24 bg-surface-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">{benefits.title}</h2>
          <p className="text-gray-400 text-lg">{benefits.subtitle}</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {benefits.items.map((item, index) => {
            const Icon = iconMap[item.icon as IconName] ?? Zap
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-5 p-6 rounded-2xl bg-surface-card border border-white/10 hover:border-accent/30 transition-colors group"
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-accent/30 to-accent-dark/20 flex items-center justify-center group-hover:from-accent/50 transition-all">
                  <Icon className="w-5 h-5 text-accent-light" />
                </div>
                {/* Text */}
                <div>
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
