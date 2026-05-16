import { useState, useEffect } from 'react'
import { Menu, X, Wind, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Beranda',    href: '#home' },
  { label: 'Layanan',   href: '#services' },
  { label: 'Tentang',   href: '#about' },
  { label: 'Portofolio',href: '#portfolio' },
  { label: 'Kontak',    href: '#contact' },
]

export default function Header() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive]   = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = navLinks.map(l => document.querySelector(l.href))
      sections.forEach(sec => {
        if (!sec) return
        const top = sec.getBoundingClientRect().top
        if (top <= 100 && top > -sec.offsetHeight + 100) {
          setActive(`#${sec.id}`)
        }
      })
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-frost border-b border-ice-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <button
            onClick={() => handleNav('#home')}
            className="flex items-center gap-2.5 group"
            aria-label="Ke Beranda"
          >
            <div className="w-9 h-9 rounded-xl bg-ice-gradient flex items-center justify-center shadow-ice group-hover:scale-110 transition-transform duration-300">
              <Wind className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <span className="block font-display font-bold text-frost-950 text-base leading-none">
                Mulateknik
              </span>
              <span className="block font-display font-medium text-ice-500 text-xs tracking-widest uppercase">
                AC Medan
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
            {navLinks.map(link => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className={`nav-link pb-1 text-sm ${
                  active === link.href ? 'text-ice-500 after:w-full' : ''
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+6208116277079"
              className="hidden sm:flex items-center gap-2 bg-ice-gradient text-white font-display font-semibold text-sm px-5 py-2.5 rounded-xl shadow-ice hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              <span>Hubungi Kami</span>
            </a>

            <button
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-ice-50 text-frost-800 hover:bg-ice-100 transition-colors"
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ transition: 'max-height 0.4s ease, opacity 0.3s ease' }}
      >
        <nav
          className="bg-white/98 backdrop-blur-md border-t border-ice-100 px-4 py-3 flex flex-col gap-1"
          aria-label="Navigasi mobile"
        >
          {navLinks.map(link => (
            <button
              key={link.href}
              onClick={() => handleNav(link.href)}
              className={`text-left px-4 py-3 rounded-xl font-display font-medium text-sm transition-colors duration-200 ${
                active === link.href
                  ? 'bg-ice-50 text-ice-600'
                  : 'text-frost-700 hover:bg-ice-50 hover:text-ice-600'
              }`}
            >
              {link.label}
            </button>
          ))}
          <a
            href="tel:+6208116277079"
            className="mt-2 flex items-center justify-center gap-2 btn-primary text-sm"
          >
            <Phone className="w-4 h-4" />
            Hubungi Kami
          </a>
        </nav>
      </div>
    </header>
  )
}
