import {
  Wrench, Droplets, Zap, RefreshCw, Wind, Settings, ArrowRight
} from 'lucide-react'

const services = [
  {
    icon: Wrench,
    title: 'Service AC Berkala/Cuci',
    desc: 'Pembersihan menyeluruh filter, evaporator, kondensor, dan drainase. Menjaga performa AC tetap optimal sepanjang tahun.',
    color: 'from-ice-400 to-ice-600',
    badge: 'Populer',
  },
  {
    icon: Droplets,
    title: 'Cuci Besar / Overhaul',
    desc: 'Pembongkaran dan pembersihan total unit AC secara mendalam. Ideal untuk AC yang lama tidak diservice.',
    color: 'from-frost-400 to-frost-600',
  },
  {
    icon: RefreshCw,
    title: 'Pergantian Sparepart',
    desc: 'Penggantian komponen AC dengan sparepart original bergaransi. Tersedia berbagai merek AC terkemuka.',
    color: 'from-ice-500 to-frost-700',
  },
  {
    icon: Zap,
    title: 'Isi Ulang / Tambah Freon',
    desc: 'Pengisian ulang refrigerant (freon) dengan takaran tepat. Mengembalikan kemampuan pendinginan AC Anda.',
    color: 'from-sky-400 to-ice-600',
  },
  {
    icon: Wind,
    title: 'Cuci AC Standing Floor',
    desc: 'Layanan khusus cuci dan perawatan AC standing floor untuk ruangan komersial dan industri.',
    color: 'from-frost-500 to-frost-700',
  },
  {
    icon: Settings,
    title: 'Instalasi & Maintenance',
    desc: 'Pemasangan AC baru dengan presisi teknis tinggi di rumah, kantor, maupun area komersial Anda.',
    color: 'from-ice-400 to-frost-600',
    badge: 'Baru',
  },
]

export default function Services() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="services" className="py-24 bg-snow relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-frost-gradient opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-display font-semibold text-ice-500 text-sm tracking-[0.2em] uppercase mb-3">
            Layanan Kami
          </p>
          <h2 className="section-title mb-4">
            Solusi Lengkap untuk{' '}
            <span className="text-gradient">Semua Kebutuhan AC</span> Anda
          </h2>
          <div className="ice-divider mx-auto mb-5" />
          <p className="section-subtitle max-w-2xl mx-auto">
            Kami menyediakan berbagai layanan perawatan dan perbaikan AC profesional
            dengan teknisi bersertifikat dan peralatan berstandar tinggi.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon
            return (
              <article
                key={i}
                className="service-card group relative"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {/* Badge */}
                {svc.badge && (
                  <span className="absolute top-5 right-5 bg-ice-gradient text-white font-display font-bold text-xs px-3 py-1 rounded-full shadow-ice">
                    {svc.badge}
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} flex items-center justify-center mb-5 shadow-ice group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-white" strokeWidth={1.8} />
                </div>

                <h3 className="font-display font-bold text-frost-900 text-xl mb-3">
                  {svc.title}
                </h3>
                <p className="font-body text-frost-600 text-sm leading-relaxed mb-5">
                  {svc.desc}
                </p>

                <button
                  onClick={scrollToContact}
                  className="flex items-center gap-1.5 text-ice-500 font-display font-semibold text-sm group-hover:gap-3 transition-all duration-300"
                >
                  Pesan Sekarang
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-5 bg-white border border-ice-100 rounded-3xl px-8 py-6 shadow-card">
            <p className="font-display font-semibold text-frost-800 text-lg">
              Butuh konsultasi? Kami siap membantu!
            </p>
            <button
              onClick={scrollToContact}
              className="btn-primary whitespace-nowrap"
            >
              Hubungi Kami
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
