import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Star, Snowflake } from 'lucide-react'

const badges = [
  'Bergaransi Resmi',
  'Teknisi Bersertifikat',
  '15.000+ Pelanggan Puas',
]

// Snowflake particle component
function SnowParticles() {
  const [flakes, setFlakes] = useState([])
  useEffect(() => {
    const generated = Array.from({ length: 18 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${6 + Math.random() * 10}s`,
      delay: `${Math.random() * 8}s`,
      size: `${10 + Math.random() * 16}px`,
      opacity: 0.3 + Math.random() * 0.5,
    }))
    setFlakes(generated)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {flakes.map(f => (
        <span
          key={f.id}
          className="absolute top-0 text-ice-200 select-none"
          style={{
            left: f.left,
            fontSize: f.size,
            opacity: f.opacity,
            animation: `snowfall ${f.duration} ${f.delay} linear infinite`,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}

export default function Hero() {
  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient"
    >
      {/* Snow particles */}
      <SnowParticles />

      {/* Decorative blobs */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-ice-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-72 h-72 bg-frost-400/20 rounded-full blur-3xl pointer-events-none" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg,transparent,transparent 60px,rgba(255,255,255,0.4) 60px,rgba(255,255,255,0.4) 61px),repeating-linear-gradient(90deg,transparent,transparent 60px,rgba(255,255,255,0.4) 60px,rgba(255,255,255,0.4) 61px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left: Text */}
          <div className="animate-fade-up">
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 frost-panel rounded-full px-4 py-2 mb-8">
              <Snowflake className="w-4 h-4 text-ice-300 animate-pulse-slow" />
              <span className="text-ice-200 font-display font-medium text-sm tracking-wide">
                #1 Jasa AC Terpercaya di Medan
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-6">
              Ahli{' '}
              <span className="relative">
                <span className="text-ice-300">Service</span>
                <span
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-ice-400 rounded"
                  style={{ boxShadow: '0 0 12px #35caff' }}
                />
              </span>{' '}
              &amp; Maintenance{' '}
              <span className="text-frost-300">AC Terpercaya</span>
            </h1>

            <p className="font-body text-ice-100 text-lg leading-relaxed mb-8 max-w-lg">
              Nikmati kenyamanan tanpa gangguan dengan layanan profesional dari{' '}
              <strong className="text-white">Mulateknik AC Medan</strong>.
              Teknisi bersertifikat, bergaransi, dan siap datang ke lokasi Anda.
            </p>

            {/* Badges */}
            <ul className="flex flex-col sm:flex-row flex-wrap gap-3 mb-10">
              {badges.map(b => (
                <li
                  key={b}
                  className="flex items-center gap-2 frost-panel rounded-xl px-4 py-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-ice-300 shrink-0" />
                  <span className="text-white font-body text-sm">{b}</span>
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToContact}
                className="btn-primary text-base py-4 px-8 rounded-2xl"
              >
                Jadwalkan Service
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={scrollToServices}
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-display font-semibold text-base px-8 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300"
              >
                Lihat Layanan
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3 mt-10">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-frost-800 bg-ice-200 overflow-hidden"
                  >
                    <img
                      src={`https://picsum.photos/seed/avatar${i}/36/36`}
                      alt={`Pelanggan ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-white font-display font-bold text-sm ml-1">4.8</span>
                </div>
                <p className="text-ice-200 text-xs font-body">dari 15.000+ pelanggan</p>
              </div>
            </div>
          </div>

          {/* Right: Hero Image */}
          <div
            className="relative hidden lg:block animate-fade-up"
            style={{ animationDelay: '0.2s' }}
          >
            {/* Main image card */}
            <div className="relative animate-float">
              <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-ice-900/50 border border-white/10">
                <img
                  src="https://picsum.photos/seed/ac-technician/600/750"
                  alt="Teknisi AC profesional sedang bekerja"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-frost-950/40 to-transparent" />
              </div>

              {/* Floating stat cards */}
              <div className="absolute -left-10 top-1/4 frost-panel rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-white font-display font-bold text-2xl">15K+</p>
                <p className="text-ice-200 font-body text-xs">Happy Customers</p>
              </div>
              <div className="absolute -right-8 bottom-1/4 frost-panel rounded-2xl px-5 py-4 shadow-xl">
                <p className="text-white font-display font-bold text-2xl">10+</p>
                <p className="text-ice-200 font-body text-xs">Tahun Pengalaman</p>
              </div>

              {/* Decorative ring */}
              <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-ice-400/30 rounded-full" />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 border-2 border-frost-400/30 rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Wave separator */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L60 68C120 56 240 32 360 24C480 16 600 24 720 32C840 40 960 48 1080 44C1200 40 1320 24 1380 16L1440 8V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#f8fbff"/>
        </svg>
      </div>
    </section>
  )
}
