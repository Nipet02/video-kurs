import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Check, ShoppingCart } from 'lucide-react'
import { siteContent } from '@/data/content'
import BuyButton from '@/components/BuyButton'
import PaymentIcons from '@/components/PaymentIcons'
import PayPalButton from '@/components/PayPalButton'

const lsUrls: Record<string, string> = {
  pocetni: process.env.NEXT_PUBLIC_LS_BEGINNER_URL ?? '',
  srednji: process.env.NEXT_PUBLIC_LS_MEDIOR_URL ?? '',
  napredni: process.env.NEXT_PUBLIC_LS_ADVANCED_URL ?? '',
}

export function generateStaticParams() {
  return siteContent.courses.map((course) => ({ slug: course.slug }))
}

interface Props {
  params: { slug: string }
}

export default function CoursePage({ params }: Props) {
  const course = siteContent.courses.find((c) => c.slug === params.slug)

  if (!course) notFound()

  const buyUrl = lsUrls[course.slug] || '#'

  return (
    <main className="min-h-screen bg-[#0F0F0F]">
      {/* Hero */}
      <section className={`relative py-24 pt-32 overflow-hidden`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-10`} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0F0F0F]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/#kursevi"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Nazad na sve kurseve
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left */}
            <div className="flex flex-col gap-5">
              <div
                className={`self-start px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${course.color} text-white`}
              >
                {course.level} nivo
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
                {course.tagline}
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed">{course.description}</p>

              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </span>
              </div>

              {/* Top-level lesson list */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                {course.lessons.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    {lesson}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right — purchase card */}
            <div className="rounded-2xl bg-surface-card border border-white/10 p-6 flex flex-col gap-5 sticky top-24">
              <div>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-bold text-white">{course.price.eur}€</span>
                  <span className="text-gray-500 text-sm mb-1">
                    / {course.price.rsd.toLocaleString()} RSD
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Jednokratno plaćanje · Doživotan pristup</p>
              </div>

              <div className="flex flex-col gap-2">
                <BuyButton url={buyUrl} label="Kupi odmah" />

                <div className="flex items-center gap-2 my-1">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-xs text-gray-600">ili plati putem</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>

                <PayPalButton
                  amountEur={course.price.eur}
                  courseName={`VideoMajstor — ${course.level}`}
                />
              </div>

              <div className="flex justify-center">
                <PaymentIcons />
              </div>

              <ul className="space-y-2 border-t border-white/10 pt-4">
                {[
                  'Doživotan pristup svim lekcijama',
                  'Pristup privatnoj Discord zajednici',
                  `Digitalni sertifikat (${course.level} nivo)`,
                  'Besplatni update — novi sadržaj',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-gray-400">
                    <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="text-center">
                <ShoppingCart className="w-4 h-4 text-gray-600 mx-auto mb-1" />
                <p className="text-xs text-gray-600">
                  Sigurno plaćanje. Možeš i kontaktirati nas pre kupovine.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white mb-8">Program kursa</h2>
        <div className="space-y-4">
          {course.modules.map((mod, modIndex) => (
            <div
              key={mod.title}
              className="rounded-xl bg-surface-card border border-white/10 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
                <span className="w-7 h-7 rounded-lg bg-accent/20 text-accent text-xs font-bold flex items-center justify-center">
                  {modIndex + 1}
                </span>
                <h3 className="font-semibold text-white text-sm">{mod.title}</h3>
                <span className="ml-auto text-xs text-gray-500">
                  {mod.lessons.length} lekcija
                </span>
              </div>
              <ul className="divide-y divide-white/5">
                {mod.lessons.map((lesson, lessonIndex) => (
                  <li
                    key={lesson.title}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-xs text-gray-600 w-5 text-right flex-shrink-0">
                      {lessonIndex + 1}.
                    </span>
                    <span className="text-sm text-gray-300 flex-1">{lesson.title}</span>
                    <span className="text-xs text-gray-600 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {lesson.duration}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <BuyButton url={buyUrl} label={`Kupi ${course.level} nivo — ${course.price.eur}€`} className="max-w-sm mx-auto" />
          <p className="text-xs text-gray-600 mt-3">
            Doživotan pristup · Sertifikat uključen
          </p>
        </div>
      </section>
    </main>
  )
}
