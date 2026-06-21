import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Benefits from '@/components/Benefits'
import CourseLevels from '@/components/CourseLevels'
import WhatYouLearn from '@/components/WhatYouLearn'
import Instructor from '@/components/Instructor'
import Testimonials from '@/components/Testimonials'
import PricingTable from '@/components/PricingTable'
import FAQ from '@/components/FAQ'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <CourseLevels />
        <WhatYouLearn />
        <Instructor />
        <Testimonials />
        <PricingTable />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
