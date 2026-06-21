import Link from 'next/link'
import { Film, Instagram, Youtube } from 'lucide-react'
import { siteContent } from '@/data/content'

// TikTok icon (not in lucide-react v0.400, so we use a simple SVG)
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.5a8.2 8.2 0 0 0 4.8 1.54V6.6a4.85 4.85 0 0 1-1.03.09z" />
    </svg>
  )
}

export default function Footer() {
  const { footer, nav } = siteContent

  return (
    <footer className="border-t border-white/10 bg-surface-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <Film className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg text-white">{nav.logo}</span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">{footer.tagline}</p>
            <div className="flex gap-3">
              <a
                href={footer.social.instagram}
                className="w-9 h-9 rounded-lg bg-surface-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={footer.social.youtube}
                className="w-9 h-9 rounded-lg bg-surface-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent/40 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={footer.social.tiktok}
                className="w-9 h-9 rounded-lg bg-surface-card border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-accent/40 transition-colors"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Brze veze
            </h4>
            <ul className="space-y-2">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Kontakt
            </h4>
            <ul className="space-y-2">
              <li>
                <a
                  href={`mailto:${footer.email}`}
                  className="text-gray-500 hover:text-accent-light text-sm transition-colors"
                >
                  {footer.email}
                </a>
              </li>
              {footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-500 hover:text-gray-300 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-600 text-sm">
          {footer.copyright}
        </div>
      </div>
    </footer>
  )
}
