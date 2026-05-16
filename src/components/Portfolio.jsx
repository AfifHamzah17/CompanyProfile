import { useState } from 'react'
import { Eye, MapPin } from 'lucide-react'

const categories = ['Semua', 'Residensial', 'Komersial', 'Industri']

const portfolio = [
  { id: 1, cat: 'Residensial', title: 'Service AC Split 1PK', loc: 'Perumahan Griya Mas, Medan', seed: 'ac-home1' },
  { id: 2, cat: 'Komersial',   title: 'Instalasi AC Kantor',  loc: 'Jl. Sudirman, Medan Baru',  seed: 'ac-office1' },
  { id: 3, cat: 'Industri',    title: 'Overhaul AC Industri', loc: 'Kawasan Industri, Deli Serdang', seed: 'ac-industrial' },
  { id: 4, cat: 'Residensial', title: 'Cuci Besar AC Rumah',  loc: 'Medan Selayang',            seed: 'ac-wash' },
  { id: 5, cat: 'Komersial',   title: 'Maintenance Hotel',    loc: 'Hotel Grand Aston, Medan',  seed: 'ac-hotel' },
  { id: 6, cat: 'Residensial', title: 'Penggantian Kompresor',loc: 'Medan Helvetia',            seed: 'ac-compressor' },
]

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('Semua')

  const filtered =
    activeFilter === 'Semua'
      ? portfolio
      : portfolio.filter(p => p.cat === activeFilter)

  return (
    <section id="portfolio" className="py-24 bg-snow relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-ice-50 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-display font-semibold text-ice-500 text-sm tracking-[0.2em] uppercase mb-3">
            Portofolio Kami
          </p>
          <h2 className="section-title mb-4">
            Ahli Service &amp; Maintenance{' '}
            <span className="text-gradient">AC Terpercaya</span>
          </h2>
          <div className="ice-divider mx-auto mb-5" />
          <p className="section-subtitle max-w-xl mx-auto">
            Ratusan proyek telah berhasil diselesaikan dengan kepuasan pelanggan yang terjaga.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`font-display font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-ice-gradient text-white shadow-ice'
                  : 'bg-white text-frost-600 border border-ice-100 hover:border-ice-300 hover:text-ice-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, i) => (
            <article
              key={item.id}
              className="portfolio-item group rounded-3xl overflow-hidden shadow-card hover:shadow-ice transition-shadow duration-300 bg-white"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/${item.seed}/600/400`}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Overlay */}
                <div className="portfolio-overlay absolute inset-0 bg-frost-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 hover:bg-white/30 transition-colors cursor-pointer">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Category pill */}
                <span className="absolute top-4 left-4 bg-ice-gradient text-white font-display font-semibold text-xs px-3 py-1.5 rounded-full shadow-ice">
                  {item.cat}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-display font-bold text-frost-900 text-lg mb-2">
                  {item.title}
                </h3>
                <p className="flex items-center gap-1.5 font-body text-frost-500 text-sm">
                  <MapPin className="w-3.5 h-3.5 text-ice-400 shrink-0" />
                  {item.loc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 relative rounded-3xl overflow-hidden">
          <div
            className="absolute inset-0 bg-hero-gradient"
            aria-hidden="true"
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-8 py-10">
            <div>
              <p className="font-display font-bold text-white text-2xl md:text-3xl leading-tight">
                Percayakan perawatan AC Anda pada kami
              </p>
              <p className="text-ice-200 font-body mt-2">
                Dapatkan konsultasi gratis dan estimasi harga hari ini.
              </p>
            </div>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="shrink-0 bg-white text-ice-600 font-display font-bold px-7 py-3.5 rounded-2xl hover:bg-ice-50 hover:shadow-lg transition-all duration-300"
            >
              Dapatkan Promo →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
