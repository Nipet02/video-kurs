import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VideoMajstor — Online kurs video editinga na srpskom',
  description:
    'Nauči profesionalni video editing u DaVinci Resolve od nule do naprednog nivoa. Srpski kurs sa 40+ lekcija, Discord zajednicom i sertifikatom.',
  keywords: [
    'video editing kurs',
    'DaVinci Resolve srpski',
    'naučiti video editing',
    'online kurs Srbija',
    'video editor kurs',
  ],
  openGraph: {
    title: 'VideoMajstor — Online kurs video editinga',
    description:
      'Postani profesionalni video editor za 3 meseca. Srpski kurs, 40+ lekcija, Discord zajednica.',
    type: 'website',
    locale: 'sr_RS',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sr" className={inter.variable}>
      <head />
      <body className="bg-[#0F0F0F] text-white antialiased">
        <Script
          src="https://app.lemonsqueezy.com/js/lemon.js"
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  )
}
