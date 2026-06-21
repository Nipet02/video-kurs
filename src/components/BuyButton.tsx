'use client'

declare global {
  interface Window {
    LemonSqueezy: {
      Url: {
        Open: (url: string) => void
      }
    }
  }
}

interface Props {
  url: string
  label?: string
  className?: string
}

export default function BuyButton({ url, label = 'Kupi sada', className = '' }: Props) {
  return (
    <a
      href={url || '#kursevi'}
      className={`lemonsqueezy-button inline-flex items-center justify-center w-full px-6 py-3 rounded-xl bg-accent hover:bg-accent-dark text-white font-semibold transition-all hover:scale-[1.02] hover:shadow-lg hover:shadow-accent/25 ${className}`}
    >
      {label}
    </a>
  )
}
