'use client'

import { motion } from 'framer-motion'
import { Play, ArrowRight, ShieldCheck } from 'lucide-react'
import { siteContent } from '@/data/content'
import PaymentIcons from './PaymentIcons'

export default function Hero() {
  const { hero } = siteContent

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-16 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-700/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent-light text-sm font-medium">
                {hero.badge}
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance"
            >
              {hero.title}{' '}
              <span className="text-accent">{hero.titleHighlight}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-400 text-lg leading-relaxed max-w-xl"
            >
              {hero.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <a
                href="#kursevi"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-semibold transition-all hover:scale-105 hover:shadow-lg hover:shadow-accent/25"
              >
                {hero.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#vestine"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 font-medium transition-all"
              >
                {hero.ctaSecondary}
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Sigurno plaćanje putem</span>
              </div>
              <PaymentIcons />
            </motion.div>
          </div>

          {/* Right — video placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-surface-card to-surface-elevated border border-white/10 aspect-video flex items-center justify-center group cursor-pointer shadow-2xl">
              {/* Fake video frame lines */}
              <div className="absolute inset-0 opacity-20">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute left-0 right-0 border-t border-white/20"
                    style={{ top: `${(i + 1) * 12.5}%` }}
                  />
                ))}
              </div>
              {/* Timeline bar at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-10 bg-black/60 flex items-center px-4 gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <div className="flex-1 h-1 rounded-full bg-white/20">
                  <div className="w-1/3 h-full rounded-full bg-accent" />
                </div>
                <span className="text-xs text-gray-400">1:24 / 4:12</span>
              </div>
              {/* Play button */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-accent/90 group-hover:bg-accent flex items-center justify-center transition-all group-hover:scale-110 shadow-lg shadow-accent/40">
                <Play className="w-6 h-6 text-white ml-1" fill="white" />
              </div>
              {/* Corner label */}
              <div className="absolute top-4 left-4 px-2 py-1 rounded bg-black/60 text-xs text-gray-300 font-mono">
                DaVinci Resolve 19
              </div>
              <div className="absolute top-4 right-4 flex gap-1">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
            </div>
            {/* Glow under card */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 bg-accent/20 blur-2xl rounded-full" />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {hero.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 p-4 rounded-xl bg-surface-card border border-white/10"
            >
              <span className="text-3xl font-bold text-accent">{stat.value}</span>
              <span className="text-sm text-gray-400">{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
