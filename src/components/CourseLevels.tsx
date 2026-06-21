'use client'

import { motion } from 'framer-motion'
import { siteContent } from '@/data/content'
import CourseCard from './CourseCard'

export default function CourseLevels() {
  const { courses } = siteContent

  return (
    <section id="kursevi" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Izaberi svoj nivo</h2>
          <p className="text-gray-400 text-lg">
            Tri pažljivo osmišljena nivoa — počni od mesta gde si sada.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <CourseCard
                course={course}
                highlight={course.slug === 'srednji'}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
