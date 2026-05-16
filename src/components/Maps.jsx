import { MapPin, Navigation, Clock, Phone } from 'lucide-react'

export default function Maps() {
  return (
    <section id="maps" className="py-20 bg-snow relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-ice-50 rounded-full
        blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-display font-semibold text-ice-500 text-sm
            tracking-[0.2em] uppercase mb-3">
            Lokasi Kami
          </p>
          <h2 className="section-title mb-4">
            Temukan{' '}
            <span className="text-gradient">Mulateknik AC Medan</span>
          </h2>
          <div className="ice-divider mx-auto mb-5" />
          <p className="section-subtitle max-w-xl mx-auto">
            Kami berlokasi di Medan Tembung, mudah dijangkau dari seluruh
            penjuru kota Medan.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">

          {/* Info cards */}
          <div className="space-y-5 lg:col-span-1">

            <div className="card-glass p-6 rounded-2xl flex gap-4 items-start
              hover:shadow-ice hover:-translate-y-1 transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-ice-50 flex items-center
                justify-center shrink-0">
                <MapPin className="w-5 h-5 text-ice-600" />
              </div>
              <div>
                <p className="font-display font-bold text-frost-900 text-sm mb-1">
                  Alamat
                </p>
                <p className="font-body text-frost-500 text-sm leading-relaxed">
                  Jl. Letda Sujono, Bandar Selamat,<br />
                  Medan Tembung, Kota Medan,<br />
                  Sumatera Utara 20224
                </p>
              </div>
            </div>

            <div className="card-glass p-6 rounded-2xl flex gap-4 items-start
              hover:shadow-ice hover:-translate-y-1 transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-frost-50 flex items-center
                justify-center shrink-0">
                <Clock className="w-5 h-5 text-frost-600" />
              </div>
              <div>
                <p className="font-display font-bold text-frost-900 text-sm mb-1">
                  Jam Operasional
                </p>
                <ul className="font-body text-frost-500 text-sm space-y-1">
                  <li className="flex justify-between gap-4">
                    <span>Senin – Jumat</span>
                    <span className="font-medium text-frost-700">08.00 – 21.00</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Sabtu</span>
                    <span className="font-medium text-frost-700">08.00 – 20.00</span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Minggu</span>
                    <span className="font-medium text-red-400">Tutup</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="card-glass p-6 rounded-2xl flex gap-4 items-start
              hover:shadow-ice hover:-translate-y-1 transition-all duration-300">
              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center
                justify-center shrink-0">
                <Phone className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-display font-bold text-frost-900 text-sm mb-1">
                  Telepon / WA
                </p>
                
                  href="tel:+6208116277079"
                  className="font-body text-ice-600 font-medium text-sm
                    hover:text-ice-700 transition-colors"
                >
                  0811-6277-079
                </a>
              </div>
            </div>

            {/* Directions button */}
            
              href="https://maps.google.com/?q=Mulateknik+AC+Medan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full
                btn-primary py-3.5 rounded-2xl"
            >
              <Navigation className="w-5 h-5" />
              Petunjuk Arah
            </a>
          </div>

          {/* Google Maps embed */}
          <div className="lg:col-span-2">
            <div className="rounded-3xl overflow-hidden shadow-card border
              border-ice-100 h-[420px] relative">
              {/* Ganti src di bawah dengan embed URL lokasi asli Anda */}
              <iframe
                title="Lokasi Mulateknik AC Medan"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3982.0!2d98.7!3d3.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3031735a2b888815%3A0x88e5a2f3a7e72e8b!2sMedan%20Tembung%2C%20Kota%20Medan%2C%20Sumatera%20Utara!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Overlay label */}
              <div className="absolute top-4 left-4 frost-panel rounded-xl
                px-4 py-3 pointer-events-none">
                <p className="font-display font-bold text-white text-sm">
                  📍 Mulateknik AC Medan
                </p>
                <p className="font-body text-ice-200 text-xs">
                  Medan Tembung, Sumatera Utara
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}