'use client'

import Link from 'next/link'
import { Check, Clock, BookOpen } from 'lucide-react'
import type { Course } from '@/data/content'
import BuyButton from './BuyButton'
import PaymentIcons from './PaymentIcons'
import PayPalButton from './PayPalButton'

const lsUrls: Record<string, string> = {
  pocetni: process.env.NEXT_PUBLIC_LS_BEGINNER_URL ?? '',
  srednji: process.env.NEXT_PUBLIC_LS_MEDIOR_URL ?? '',
  napredni: process.env.NEXT_PUBLIC_LS_ADVANCED_URL ?? '',
}

interface Props {
  course: Course
  highlight?: boolean
}

export default function CourseCard({ course, highlight = false }: Props) {
  const buyUrl = lsUrls[course.slug] || '#'

  return (
    <div
      className={`relative flex flex-col rounded-2xl bg-surface-card border transition-all duration-300 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/10 overflow-hidden ${
        highlight ? 'border-accent shadow-lg shadow-accent/20' : 'border-white/10'
      }`}
    >
      {/* Gradient top bar */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${course.color}`} />

      {/* Popular badge */}
      {highlight && (
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full bg-accent text-white text-xs font-bold">
            {course.badge}
          </span>
        </div>
      )}

      <div className="flex flex-col flex-1 p-6 gap-4">
        {/* Level badge */}
        {!highlight && (
          <span className="self-start px-2.5 py-1 rounded-full bg-white/10 text-gray-300 text-xs font-medium">
            {course.badge}
          </span>
        )}

        {/* Header */}
        <div>
          <div className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold mb-2 bg-gradient-to-r ${course.color} text-white`}>
            {course.level}
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{course.tagline}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{course.description}</p>
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration.split('·')[0].trim()}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="w-3.5 h-3.5" />
            {course.duration.split('·')[1]?.trim()}
          </span>
        </div>

        {/* Lessons */}
        <ul className="space-y-1.5">
          {course.lessons.map((lesson) => (
            <li key={lesson} className="flex items-start gap-2 text-sm text-gray-300">
              <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <span>{lesson}</span>
            </li>
          ))}
        </ul>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price */}
        <div className="border-t border-white/10 pt-4">
          <div className="flex items-end gap-2 mb-1">
            <span className="text-3xl font-bold text-white">{course.price.eur}€</span>
            <span className="text-gray-500 text-sm mb-1">/ {course.price.rsd.toLocaleString()} RSD</span>
          </div>
          <p className="text-xs text-gray-500 mb-4">Jednokratno plaćanje · Doživotan pristup</p>

          {/* Buttons */}
          <div className="flex flex-col gap-2">
            <Link
              href={`/kursevi/${course.slug}`}
              className="inline-flex items-center justify-center w-full px-6 py-2.5 rounded-xl border border-white/20 text-white hover:bg-white/10 text-sm font-medium transition-all"
            >
              Saznaj više →
            </Link>
            <BuyButton url={buyUrl} label="Kupi sada" />

            {/* PayPal separator */}
            <div className="flex items-center gap-2 my-1">
              <div className="flex-1 h-px bg-white/10" />
              <span className="text-xs text-gray-600">ili plati putem</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>
            <PayPalButton amountEur={course.price.eur} courseName={`VideoMajstor — ${course.level}`} />

            {/* Payment icons */}
            <div className="flex justify-center pt-1">
              <PaymentIcons />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
