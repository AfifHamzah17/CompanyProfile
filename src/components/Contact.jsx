import { useState } from 'react'
import { toast } from 'react-toastify'
import {
  Phone, Mail, MapPin, Clock, Send, User, MessageSquare, ChevronDown
} from 'lucide-react'

const serviceOptions = [
  'Pilih Layanan...',
  'Service AC Berkala/Cuci',
  'Cuci Besar / Overhaul',
  'Pergantian Sparepart',
  'Isi Ulang / Tambah Freon',
  'Cuci AC Standing Floor',
  'Instalasi AC Baru',
  'Lainnya',
]

const contactInfo = [
  {
    icon: Phone,
    label: 'Telepon / WhatsApp',
    value: '0811-6277-079',
    href: 'tel:+6208116277079',
    color: 'bg-ice-50 text-ice-600',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@mulateknikac.com',
    href: 'mailto:info@mulateknikac.com',
    color: 'bg-frost-50 text-frost-600',
  },
  {
    icon: MapPin,
    label: 'Lokasi',
    value: 'Jl. Letda Sujono, Bandar Selamat, Medan Tembung',
    href: '#',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: Clock,
    label: 'Jam Operasional',
    value: 'Senin – Sabtu: 08.00 – 21.00 WIB',
    href: null,
    color: 'bg-ice-50 text-ice-600',
  },
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '', phone: '', email: '', service: '', message: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Nama wajib diisi.'
    if (!form.phone.trim()) e.phone = 'Nomor HP wajib diisi.'
    else if (!/^[0-9+\-\s]{8,15}$/.test(form.phone)) e.phone = 'Nomor HP tidak valid.'
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Format email tidak valid.'
    if (!form.service || form.service === 'Pilih Layanan...')
      e.service = 'Pilih layanan yang dibutuhkan.'
    if (!form.message.trim()) e.message = 'Pesan tidak boleh kosong.'
    return e
  }

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      toast.error('Harap lengkapi semua field yang diperlukan.', {
        position: 'top-right',
        icon: '⚠️',
      })
      return
    }

    setLoading(true)
    await new Promise(r => setTimeout(r, 1200)) // simulate API

    toast.success(
      `Terima kasih, ${form.name}! Pesan Anda berhasil dikirim. Tim kami akan segera menghubungi Anda.`,
      { position: 'top-right', autoClose: 5000, icon: '✅' }
    )
    setForm({ name: '', phone: '', email: '', service: '', message: '' })
    setErrors({})
    setLoading(false)
  }

  const inputBase =
    'w-full font-body text-frost-800 text-sm bg-white border rounded-xl px-4 py-3 outline-none transition-all duration-200 placeholder:text-frost-300'
  const inputNormal =
    `${inputBase} border-ice-100 focus:border-ice-400 focus:ring-2 focus:ring-ice-100`
  const inputError =
    `${inputBase} border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100`

  const err = (field) => errors[field] && (
    <p className="mt-1.5 text-red-500 text-xs font-body">{errors[field]}</p>
  )

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-ice-50 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="font-display font-semibold text-ice-500 text-sm tracking-[0.2em] uppercase mb-3">
            Kontak
          </p>
          <h2 className="section-title mb-4">
            <span className="text-gradient">Hubungi Kami</span> Sekarang
          </h2>
          <div className="ice-divider mx-auto mb-5" />
          <p className="section-subtitle max-w-xl mx-auto">
            Konsultasi gratis, tanpa biaya apapun. Tim kami siap memberikan solusi terbaik untuk AC Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">

          {/* Contact Info */}
          <aside className="lg:col-span-2 space-y-5">
            <div className="card-glass p-8 rounded-3xl">
              <h3 className="font-display font-bold text-frost-900 text-xl mb-6">
                Informasi Kontak
              </h3>
              <ul className="space-y-5">
                {contactInfo.map((c, i) => {
                  const Icon = c.icon
                  const inner = (
                    <div className="flex gap-4 items-start">
                      <div className={`w-11 h-11 rounded-xl ${c.color} bg-opacity-10 flex items-center justify-center shrink-0 mt-0.5`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-display font-medium text-frost-500 text-xs mb-0.5">
                          {c.label}
                        </p>
                        <p className="font-body text-frost-800 font-medium text-sm leading-snug">
                          {c.value}
                        </p>
                      </div>
                    </div>
                  )

                  return c.href && c.href !== '#'
                    ? <li key={i}><a href={c.href} className="hover:opacity-75 transition-opacity">{inner}</a></li>
                    : <li key={i}>{inner}</li>
                })}
              </ul>
            </div>

            {/* WhatsApp quick CTA */}
            <a
              href="https://wa.me/6208116277079?text=Halo%20Mulateknik%20AC%20Medan%2C%20saya%20ingin%20konsultasi%20tentang%20service%20AC."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full bg-green-500 hover:bg-green-600 text-white font-display font-semibold py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.553 4.118 1.522 5.854L.057 23.63a.75.75 0 0 0 .93.93l5.773-1.465A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.96 0-3.8-.53-5.384-1.453l-.385-.228-3.988 1.013 1.014-3.885-.25-.4A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
              Chat WhatsApp
            </a>
          </aside>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="card-glass p-8 rounded-3xl">
              <h3 className="font-display font-bold text-frost-900 text-xl mb-6">
                Kirim Pesan
              </h3>

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid sm:grid-cols-2 gap-5 mb-5">

                  {/* Name */}
                  <div>
                    <label className="block font-display font-medium text-frost-700 text-sm mb-1.5">
                      <User className="inline w-4 h-4 mr-1 text-ice-400" />
                      Nama Lengkap <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Budi Santoso"
                      value={form.name}
                      onChange={e => handleChange('name', e.target.value)}
                      className={errors.name ? inputError : inputNormal}
                    />
                    {err('name')}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block font-display font-medium text-frost-700 text-sm mb-1.5">
                      <Phone className="inline w-4 h-4 mr-1 text-ice-400" />
                      No. HP / WhatsApp <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="0811-6277-079"
                      value={form.phone}
                      onChange={e => handleChange('phone', e.target.value)}
                      className={errors.phone ? inputError : inputNormal}
                    />
                    {err('phone')}
                  </div>
                </div>

                {/* Email */}
                <div className="mb-5">
                  <label className="block font-display font-medium text-frost-700 text-sm mb-1.5">
                    <Mail className="inline w-4 h-4 mr-1 text-ice-400" />
                    Email <span className="text-frost-400 text-xs">(opsional)</span>
                  </label>
                  <input
                    type="email"
                    placeholder="budi@email.com"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    className={errors.email ? inputError : inputNormal}
                  />
                  {err('email')}
                </div>

                {/* Service */}
                <div className="mb-5">
                  <label className="block font-display font-medium text-frost-700 text-sm mb-1.5">
                    Layanan yang Dibutuhkan <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <select
                      value={form.service}
                      onChange={e => handleChange('service', e.target.value)}
                      className={`${errors.service ? inputError : inputNormal} appearance-none pr-10 cursor-pointer`}
                    >
                      {serviceOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-frost-400 pointer-events-none" />
                  </div>
                  {err('service')}
                </div>

                {/* Message */}
                <div className="mb-7">
                  <label className="block font-display font-medium text-frost-700 text-sm mb-1.5">
                    <MessageSquare className="inline w-4 h-4 mr-1 text-ice-400" />
                    Pesan / Deskripsi Masalah <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Contoh: AC di kamar tidur tidak dingin sejak 2 hari lalu, sudah isi freon tapi masih sama..."
                    value={form.message}
                    onChange={e => handleChange('message', e.target.value)}
                    className={`${errors.message ? inputError : inputNormal} resize-none`}
                  />
                  {err('message')}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-base py-4 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                      </svg>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Kirim Pesan
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
