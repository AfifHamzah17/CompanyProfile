import { useState, useEffect } from 'react'
import { ArrowUp, MessageCircle, Phone, X } from 'lucide-react'

export default function FAB() {
  const [showTop, setShowTop]   = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const actions = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      href: 'https://wa.me/6208116277079?text=Halo%20Mulateknik%20AC%20Medan%2C%20saya%20butuh%20bantuan%20service%20AC.',
      className: 'bg-green-500 hover:bg-green-600 shadow-lg shadow-green-500/30',
    },
    {
      icon: Phone,
      label: 'Telepon',
      href: 'tel:+6208116277079',
      className: 'bg-ice-500 hover:bg-ice-600 shadow-lg shadow-ice-500/30',
    },
  ]

  return (
    <>
      {/* Scroll to Top */}
      {/* FIX: Increased z-index to 51 so it sits above the FAB container (z-50) */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll ke atas"
        className={`fixed bottom-24 right-5 z-[51] w-11 h-11 rounded-full bg-white border border-ice-100 shadow-frost flex items-center justify-center text-ice-600 hover:bg-ice-50 hover:-translate-y-1 transition-all duration-300 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Expandable FAB */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">

        {/* Sub-actions */}
        <div
          className={`flex flex-col items-end gap-3 transition-all duration-300 ${
            open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
          }`}
        >
          {actions.map(a => {
            const Icon = a.icon
            return (
              <a
                key={a.label}
                href={a.href}
                target={a.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`flex items-center gap-3 text-white font-display font-semibold text-sm px-4 py-3 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 ${a.className}`}
              >
                <span>{a.label}</span>
                <Icon className="w-5 h-5" />
              </a>
            )
          })}
        </div>

        {/* Main toggle button */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Tutup menu kontak' : 'Buka menu kontak'}
          aria-expanded={open}
          className="w-14 h-14 rounded-2xl bg-ice-gradient shadow-ice flex items-center justify-center text-white hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300"
        >
          {open
            ? <X className="w-6 h-6" />
            : <MessageCircle className="w-6 h-6" />
          }
        </button>
      </div>
    </>
  )
}