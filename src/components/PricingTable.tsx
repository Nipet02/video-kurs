'use client'

import { motion } from 'framer-motion'
import { Check, Minus } from 'lucide-react'
import { siteContent } from '@/data/content'
import BuyButton from './BuyButton'

// NEXT_PUBLIC_ vars are inlined at build time, safe to use in client components
const lsUrls: Record<string, string> = {
  pocetni: process.env.NEXT_PUBLIC_LS_BEGINNER_URL ?? '',
  srednji: process.env.NEXT_PUBLIC_LS_MEDIOR_URL ?? '',
  napredni: process.env.NEXT_PUBLIC_LS_ADVANCED_URL ?? '',
}

type RowValue = string | boolean

interface TableRow {
  feature: string
  pocetni: RowValue
  srednji: RowValue
  napredni: RowValue
}

const rows: TableRow[] = [
  { feature: 'Trajanje', pocetni: '4 nedelje', srednji: '6 nedelja', napredni: '8 nedelja' },
  { feature: 'Broj lekcija', pocetni: '12', srednji: '20', napredni: '30' },
  { feature: 'Discord zajednica', pocetni: true, srednji: true, napredni: true },
  { feature: 'Sertifikat', pocetni: true, srednji: true, napredni: true },
  { feature: 'Color grading', pocetni: false, srednji: true, napredni: true },
  { feature: 'Motion graphics', pocetni: false, srednji: false, napredni: true },
  { feature: 'Biznis modul', pocetni: false, srednji: false, napredni: true },
]

function CellValue({ value }: { value: RowValue }) {
  if (typeof value === 'boolean') {
    return value ? (
      <Check className="w-5 h-5 text-emerald-400 mx-auto" />
    ) : (
      <Minus className="w-5 h-5 text-gray-600 mx-auto" />
    )
  }
  return <span className="text-gray-300 text-sm">{value}</span>
}

export default function PricingTable() {
  const { courses } = siteContent

  return (
    <section id="cene" className="py-24 bg-surface-card/20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Uporedi nivoe</h2>
          <p className="text-gray-400">Sve što dobijaš u svakom nivou, na jednom mestu.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="overflow-x-auto rounded-2xl border border-white/10"
        >
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-4 text-gray-500 font-medium text-sm w-1/4">
                  Karakteristika
                </th>
                {courses.map((course) => (
                  <th
                    key={course.id}
                    className={`p-4 text-center ${
                      course.slug === 'srednji' ? 'bg-accent/10' : ''
                    }`}
                  >
                    <div
                      className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold mb-1 bg-gradient-to-r ${course.color} text-white`}
                    >
                      {course.level}
                    </div>
                    {course.slug === 'srednji' && (
                      <div className="text-[10px] text-accent-light">★ Najpopularniji</div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={`border-b border-white/10 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}
                >
                  <td className="p-4 text-gray-400 text-sm">{row.feature}</td>
                  <td className="p-4 text-center">
                    <CellValue value={row.pocetni} />
                  </td>
                  <td className="p-4 text-center bg-accent/5">
                    <CellValue value={row.srednji} />
                  </td>
                  <td className="p-4 text-center">
                    <CellValue value={row.napredni} />
                  </td>
                </tr>
              ))}

              {/* Price row */}
              <tr className="border-b-0">
                <td className="p-4 font-semibold text-white text-sm">Cena</td>
                {courses.map((course) => (
                  <td
                    key={course.id}
                    className={`p-4 text-center ${course.slug === 'srednji' ? 'bg-accent/5' : ''}`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-2xl font-bold text-white">{course.price.eur}€</span>
                      <span className="text-xs text-gray-500">{course.price.rsd.toLocaleString()} RSD</span>
                      <BuyButton
                        url={lsUrls[course.slug] || '#'}
                        label="Kupi"
                        className="!py-2 !px-4 text-sm"
                      />
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  )
}
