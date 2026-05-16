import { Shield, Award, Clock, Users, CheckCircle, Snowflake } from 'lucide-react'

const stats = [
  { icon: Users, value: '15K+', label: 'Happy Customers' },
  { icon: Award, value: '4.8',  label: 'Rating Pelanggan' },
  { icon: Users, value: '51+',  label: 'Pro Experts' },
  { icon: Clock, value: '10+',  label: 'Tahun Pengalaman' },
]

const whyUs = [
  {
    icon: Shield,
    title: 'Teknisi Bersertifikat',
    desc: 'Semua teknisi kami telah tersertifikasi dan menjalani pelatihan intensif untuk hasil kerja terbaik.',
    color: 'bg-ice-50 text-ice-600',
  },
  {
    icon: Clock,
    title: 'Harga Transparan',
    desc: 'Tidak ada biaya tersembunyi. Estimasi harga diberikan sebelum pekerjaan dimulai.',
    color: 'bg-frost-50 text-frost-600',
  },
  {
    icon: Award,
    title: 'Layanan Lengkap',
    desc: 'Mulai dari cuci ringan hingga overhaul besar, semua tersedia dalam satu layanan.',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: Snowflake,
    title: 'Layanan Cepat & Efisien',
    desc: 'Kami berkomitmen datang tepat waktu dan menyelesaikan pekerjaan secara efisien.',
    color: 'bg-ice-50 text-ice-600',
  },
]

export default function About() {
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative top blob */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-ice-50 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* --- Two-column: Image + Text --- */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          {/* Image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-3xl overflow-hidden h-52 shadow-card">
                  <img
                    src="https://picsum.photos/seed/ac-service1/400/300"
                    alt="Teknisi melakukan service AC"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden h-36 shadow-card">
                  <img
                    src="https://picsum.photos/seed/ac-spare/400/250"
                    alt="Sparepart AC"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-3xl overflow-hidden h-36 shadow-card">
                  <img
                    src="https://picsum.photos/seed/ac-indoor/400/250"
                    alt="Unit AC indoor"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden h-52 shadow-card">
                  <img
                    src="https://picsum.photos/seed/ac-team/400/300"
                    alt="Tim Mulateknik AC"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating experience badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-ice-gradient text-white font-display font-bold rounded-2xl px-6 py-4 shadow-ice text-center whitespace-nowrap">
              <p className="text-3xl">10+</p>
              <p className="text-ice-100 text-xs font-medium">Tahun Pengalaman</p>
            </div>
          </div>

          {/* Text */}
          <div className="pt-8">
            <p className="font-display font-semibold text-ice-500 text-sm tracking-[0.2em] uppercase mb-3">
              Mulateknik AC Medan
            </p>
            <h2 className="section-title mb-4">
              Berpengalaman, Profesional,{' '}
              <span className="text-gradient">dan Terpercaya</span>
            </h2>
            <div className="ice-divider mb-6" />
            <p className="section-subtitle mb-5">
              Di <strong>Mulateknik AC Medan</strong>, kami berkomitmen memberikan
              solusi terbaik untuk setiap permasalahan AC Anda. Dengan pengalaman
              lebih dari 10 tahun di industri ini, tim kami telah melayani ribuan
              pelanggan di seluruh kota Medan dan sekitarnya.
            </p>
            <p className="font-body text-frost-500 leading-relaxed mb-8">
              Kami memahami bahwa kenyamanan Anda adalah prioritas utama. Oleh
              karena itu, kami selalu menggunakan peralatan berstandar tinggi dan
              sparepart berkualitas untuk memastikan AC Anda beroperasi secara
              optimal.
            </p>

            <ul className="space-y-3 mb-8">
              {['Tenaga Berpengalaman', 'Harga Terjangkau', 'Layanan Cepat dan Efisien', 'Layanan Lengkap'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-ice-500 shrink-0" />
                  <span className="font-body text-frost-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <button onClick={scrollToContact} className="btn-primary">
              Hubungi Kami
            </button>
          </div>
        </div>

        {/* Stats Band */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} className="card-glass p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-ice-50 flex items-center justify-center mx-auto mb-3">
                  <Icon className="w-6 h-6 text-ice-500" />
                </div>
                <p className="font-display font-bold text-3xl text-frost-950 mb-1">{s.value}</p>
                <p className="font-body text-frost-500 text-sm">{s.label}</p>
              </div>
            )
          })}
        </div>

        {/* Why Us */}
        <div className="text-center mb-12">
          <p className="font-display font-semibold text-ice-500 text-sm tracking-[0.2em] uppercase mb-3">
            Mengapa Pilih Kami
          </p>
          <h2 className="section-title">
            Keunggulan{' '}
            <span className="text-gradient">Mulateknik AC Medan</span>
          </h2>
          <div className="ice-divider mx-auto mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyUs.map((w, i) => {
            const Icon = w.icon
            return (
              <div key={i} className="card-glass p-6 hover:shadow-ice hover:-translate-y-1 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl ${w.color} flex items-center justify-center mb-4 bg-opacity-10`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-frost-900 text-base mb-2">{w.title}</h3>
                <p className="font-body text-frost-500 text-sm leading-relaxed">{w.desc}</p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
