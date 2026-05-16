import { Wind, MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react'

const footerLinks = {
  Layanan: [
    'Service AC Berkala',
    'Cuci Besar / Overhaul',
    'Pergantian Sparepart',
    'Isi Ulang Freon',
    'Instalasi AC Baru',
  ],
  Perusahaan: [
    'Tentang Kami',
    'Portofolio',
    'Testimoni',
    'Blog & Tips AC',
    'Hubungi Kami',
  ],
}

const socials = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Facebook,  href: 'https://facebook.com',  label: 'Facebook' },
  { icon: Youtube,   href: 'https://youtube.com',   label: 'YouTube' },
]

export default function Footer() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-frost-950 text-white relative overflow-hidden">
      {/* Top wave */}
      <div className="w-full pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 0L60 8C120 16 240 32 360 36C480 40 600 32 720 24C840 16 960 8 1080 12C1200 16 1320 32 1380 40L1440 48V0H1380C1320 0 1200 0 1080 0C960 0 840 0 720 0C600 0 480 0 360 0C240 0 120 0 60 0H0Z" fill="#f8fbff"/>
        </svg>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-ice-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-frost-800/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">

        {/* Top grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => scrollTo('#home')}
              className="flex items-center gap-2.5 mb-5 group"
            >
              <div className="w-10 h-10 rounded-xl bg-ice-gradient flex items-center justify-center shadow-ice group-hover:scale-110 transition-transform duration-300">
                <Wind className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="block font-display font-bold text-white text-lg leading-none">Mulateknik</span>
                <span className="block font-display font-medium text-ice-400 text-xs tracking-widest uppercase">AC Medan</span>
              </div>
            </button>

            <p className="font-body text-frost-300 text-sm leading-relaxed mb-6">
              Solusi AC profesional terpercaya di Medan sejak 2013. Teknisi bersertifikat, bergaransi, dan siap melayani Anda.
            </p>

            {/* Contact mini */}
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-ice-400 mt-0.5 shrink-0" />
                <span className="font-body text-frost-400 text-sm">Jl. Letda Sujono, Medan Tembung</span>
              </li>
              <li>
                <a href="tel:+6208116277079" className="flex items-center gap-3 hover:text-ice-400 transition-colors group">
                  <Phone className="w-4 h-4 text-ice-400 shrink-0" />
                  <span className="font-body text-frost-400 text-sm group-hover:text-ice-400 transition-colors">0811-6277-079</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@mulateknikac.com" className="flex items-center gap-3 hover:text-ice-400 transition-colors group">
                  <Mail className="w-4 h-4 text-ice-400 shrink-0" />
                  <span className="font-body text-frost-400 text-sm group-hover:text-ice-400 transition-colors">info@mulateknikac.com</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-white text-base mb-5 relative after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-ice-500 pb-2">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link}>
                    <button
                      onClick={() => scrollTo('#services')}
                      className="font-body text-frost-400 text-sm hover:text-ice-400 transition-colors text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter / Social */}
          <div>
            <h4 className="font-display font-bold text-white text-base mb-5 relative after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-ice-500 pb-2">
              Ikuti Kami
            </h4>
            <p className="font-body text-frost-400 text-sm mb-5">
              Dapatkan tips perawatan AC dan promo terbaru dari sosial media kami.
            </p>
            <div className="flex gap-3 mb-8">
              {socials.map(s => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl bg-frost-800 flex items-center justify-center hover:bg-ice-gradient hover:shadow-ice transition-all duration-300"
                  >
                    <Icon className="w-5 h-5 text-frost-300" />
                  </a>
                )
              })}
            </div>

            {/* WhatsApp pill */}
            <a
              href="https://wa.me/6208116277079"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 font-display font-medium text-sm px-4 py-2.5 rounded-xl hover:bg-green-500/20 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Online – Chat Sekarang
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-frost-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-frost-500 text-sm">
            © {new Date().getFullYear()} Mulateknik AC Medan. Semua hak dilindungi.
          </p>
          <p className="font-body text-frost-600 text-xs">
            Dibuat dengan ❤️ oleh tim Mulateknik
          </p>
        </div>
      </div>
    </footer>
  )
}
