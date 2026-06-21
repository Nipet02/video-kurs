'use client'

import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { siteContent } from '@/data/content'

export default function WhatYouLearn() {
  const { whatYouLearn } = siteContent

  return (
    <section id="vestine" className="py-24 bg-surface-elevated/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{whatYouLearn.title}</h2>
            <p className="text-gray-400 text-lg mb-6">{whatYouLearn.subtitle}</p>
            <div className="p-4 rounded-xl bg-accent/10 border border-accent/20 text-sm text-accent-light">
              Sve veštine su direktno primenjive — nema teorije bez prakse.
            </div>
          </motion.div>

          {/* Right — skills list */}
          <ul className="space-y-3">
            {whatYouLearn.skills.map((skill, index) => (
              <motion.li
                key={skill}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-surface-card border border-white/10 hover:border-accent/20 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span className="text-gray-200 text-sm">{skill}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
