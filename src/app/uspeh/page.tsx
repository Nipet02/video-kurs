'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Home, Mail } from 'lucide-react'

export default function UspehPage() {
  return (
    <main className="min-h-screen bg-[#0F0F0F] flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative text-center max-w-md">
        {/* Animated checkmark */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
          className="w-24 h-24 rounded-full bg-emerald-500/20 border-2 border-emerald-500/40 flex items-center justify-center mx-auto mb-8"
        >
          <motion.svg
            viewBox="0 0 52 52"
            className="w-12 h-12"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.path
              d="M14 27 L22 35 L38 18"
              fill="none"
              stroke="#10B981"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            />
          </motion.svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col gap-4"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white">
            Hvala na kupovini! 🎉
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">
            Pristup kursu stiže na tvoj email u roku od nekoliko minuta.
          </p>

          <div className="flex items-center gap-3 p-4 rounded-xl bg-surface-card border border-amber-500/20 text-amber-400/80 text-sm">
            <Mail className="w-4 h-4 flex-shrink-0" />
            <span>Proveri spam folder ako ne vidiš email.</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-medium transition-all"
            >
              <Home className="w-4 h-4" />
              Nazad na početnu
            </Link>
            <a
              href="mailto:hello@videomajstor.rs"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-gray-300 hover:bg-white/10 font-medium transition-all"
            >
              Kontaktiraj nas
            </a>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
