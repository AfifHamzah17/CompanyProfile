# 🌬️ Mulateknik AC Medan — Website

Landing page profesional untuk jasa service AC di Medan, dibangun dengan **React + Vite + Tailwind CSS**.

---

## 🚀 Cara Setup & Menjalankan

### 1. Buat proyek Vite baru (atau gunakan folder ini langsung)

```bash
# Jika mulai dari nol:
npm create vite@latest mulateknik-ac -- --template react
cd mulateknik-ac
```

### 2. Install semua dependensi

```bash
npm install
npm install react-toastify lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Salin semua file dari repo ini ke folder proyek

Struktur file yang perlu ada:

```
mulateknik-ac/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── Services.jsx
        ├── About.jsx
        ├── Portfolio.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── FAB.jsx
```

### 4. Jalankan development server

```bash
npm run dev
```

Buka browser di: **http://localhost:5173**

### 5. Build untuk production

```bash
npm run build
npm run preview  # preview hasil build
```

---

## 🎨 Fitur Utama

| Fitur | Keterangan |
|---|---|
| **Responsive** | Mobile-first, tampil sempurna di semua perangkat |
| **Burger Menu** | Hamburger menu animasi dengan smooth scroll ke section |
| **Scroll Progress** | Bar progress berwarna es di bagian atas halaman |
| **Hero Section** | Efek salju (snowflake) animasi + statistik floating |
| **Services Grid** | 6 layanan dengan hover efek glassmorphism |
| **About Section** | Kolase foto + statistik + keunggulan |
| **Portfolio** | Filter by kategori (Residensial/Komersial/Industri) |
| **Contact Form** | Validasi lengkap + React-Toastify notification |
| **FAB** | Floating button: WhatsApp + Telepon + Scroll to Top |
| **Frost Theme** | Palet biru es, efek glassmorphism, gradient modern |

---

## 🎨 Kustomisasi

### Mengganti nomor WhatsApp/Telepon
Cari dan ganti semua `6208116277079` dengan nomor Anda di:
- `src/components/Header.jsx`
- `src/components/Contact.jsx`
- `src/components/Footer.jsx`
- `src/components/FAB.jsx`

### Mengganti warna utama
Edit `tailwind.config.js` di bagian `colors.ice` dan `colors.frost`.

### Mengganti gambar
Semua gambar menggunakan [Lorem Picsum](https://picsum.photos). Ganti URL `https://picsum.photos/seed/...` dengan URL gambar asli Anda.

### Mengganti konten teks
Edit langsung di masing-masing file komponen sesuai kebutuhan.

---

## 📦 Teknologi

- **React 18** – UI Library
- **Vite 5** – Build tool ultra-cepat
- **Tailwind CSS 3** – Utility-first styling
- **React-Toastify** – Notifikasi toast
- **Lucide React** – Icon library
- **Plus Jakarta Sans + DM Sans** – Google Fonts

---

© 2025 Mulateknik AC Medan
