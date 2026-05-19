# Dokumen Desain: Landing Page Karang Taruna Safira Mangesti Raya

Dokumen ini merinci arsitektur, desain visual, struktur data, dan spesifikasi interaksi untuk landing page modern Karang Taruna Safira Mangesti Raya.

---

## 1. Desain Visual & Sistem Warna (Tailwind CSS v4)

Landing page ini mengusung estetika *modern community, clean, youthful, professional, & responsive* dengan perpaduan glassmorphism ringan dan gradasi modern yang halus.

### Palet Warna
*   **Primary (Navy)**:
    *   `Slate 950` (`#020617`): Background gelap terdalam.
    *   `Slate 900` (`#0f172a`): Background section gelap utama.
    *   `Slate 800` (`#1e293b`): Latar belakang kartu/elemen glassmorphism gelap.
*   **Secondary (Biru Muda)**:
    *   `Sky 500` (`#0ea5e9`): Aksen teks, link aktif, border bercahaya.
    *   `Sky 400` (`#38bdf8`): Teks pendukung pada latar gelap, gradient start.
*   **Accent (Orange)**:
    *   `Orange 500` (`#f97316`): Tombol CTA utama ("Gabung Kegiatan"), aksen status penting.
    *   `Orange 600` (`#ea580c`): Efek hover pada tombol CTA utama.
*   **Neutral Light**:
    *   `Slate 50` (`#f8fafc`): Latar belakang section terang utama.
    *   `Slate 100` (`#f1f5f9`): Latar belakang card/elemen terang.
    *   `White` (`#ffffff`): Teks utama di latar gelap, latar kartu di latar terang.

### Gaya Estetika & Dekorasi
*   **Glassmorphism**: Backdrop blur (`backdrop-blur-md bg-white/70` di light mode / `bg-slate-900/80` di dark mode) dengan border tipis (`border-white/10` atau `border-slate-800`).
*   **Gradients**: Kombinasi warna halus (`bg-gradient-to-tr from-slate-950 via-slate-900 to-sky-950` untuk latar gelap).
*   **Rounded & Shadows**: Menggunakan border-radius ekstra bulat (`rounded-2xl` & `rounded-3xl`) dengan bayangan halus (`shadow-xl shadow-slate-900/5` atau `shadow-sky-500/5`).
*   **Tipografi**: Font keluarga **Inter** atau **Plus Jakarta Sans** untuk memberikan kesan modern, rapi, dan mudah dibaca.

---

## 2. Struktur Folder & Modul Project

Implementasi akan mengikuti struktur Next.js App Router (TypeScript) dengan organisasi modular sebagai berikut:

```text
/
├── app/
│   ├── layout.tsx         # Root layout, import font, SEO meta tags, metadata
│   ├── page.tsx           # Halaman utama landing page (Page Server Component)
│   └── globals.css        # CSS Global + Inisialisasi Tailwind v4
├── components/
│   ├── Navbar.tsx         # Sticky navigation with mobile menu & scrollspy (Client Component)
│   ├── Footer.tsx         # Footer dengan alamat, kontak, & quick links
│   └── GalleryModal.tsx   # Modal popup untuk perbesaran foto galeri (Client Component)
├── sections/
│   ├── Hero.tsx           # Hero section (Headline, CTA, floating blur, intro image)
│   ├── About.tsx          # Sejarah, Visi, Misi (layout 2 kolom)
│   ├── Programs.tsx       # Grid program unggulan (6 program cards)
│   ├── Agenda.tsx         # Timeline agenda kegiatan interaktif
│   ├── Gallery.tsx        # Masonry grid gallery dengan filter kategori & zoom
│   └── Organization.tsx   # Grid profil pengurus Karang Taruna
├── data/
│   └── kartarData.ts      # Single source of truth untuk seluruh teks & gambar
└── public/
    └── assets/            # Lokasi penyimpanan gambar/logo lokal jika diperlukan
```

---

## 3. Skema Data (`data/kartarData.ts`)

Seluruh data konten dipisahkan agar kode presentasi bersih dan mudah dimodifikasi di masa depan.

```typescript
export interface Program {
  id: string;
  title: string;
  description: string;
  iconName: string; // Nama ikon Lucide
  gradient: string; // Tailwind class gradient
}

export interface Agenda {
  id: string;
  date: string;
  title: string;
  status: 'mendatang' | 'selesai';
  description: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Sosial' | 'Olahraga' | 'Agama' | 'Kreatif';
  imageUrl: string; // Foto dari Unsplash kualitas tinggi
  date: string;
}

export interface Pengurus {
  id: string;
  name: string;
  role: string;
  division: string;
  imageUrl: string; // Foto Unsplash bertema potret profesional
  socials: {
    instagram?: string;
    linkedin?: string;
  };
}
```

---

## 4. Spesifikasi Animasi (Framer Motion)

Untuk memberikan kesan premium, setiap interaksi menggunakan animasi dengan fisika pegas (*spring physics*):

1.  **Scroll Reveal (Muncul Saat Scroll)**
    *   Efek: `opacity: 0`, `y: 40` -> `opacity: 1`, `y: 0`
    *   Durasi: `transition: { type: "spring", stiffness: 50, damping: 20 }`
    *   Metode: `whileInView` pada Framer Motion, terpicu sekali (`viewport: { once: true }`).

2.  **Hero Floating Blurs**
    *   Dua lingkaran latar blur besar yang bergerak melingkar/naik-turun perlahan secara kontinu.
    *   Animasi: `animate={{ y: [0, -25, 0], x: [0, 15, 0] }}` dengan `transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}`.

3.  **Program Cards Hover**
    *   Animasi: `whileHover={{ y: -8, scale: 1.02 }}` dengan `transition={{ type: "spring", stiffness: 300, damping: 15 }}`.
    *   Shadow transisi dari `shadow-md` ke `shadow-xl shadow-sky-500/10`.

4.  **Pengurus Cards Hover**
    *   Foto Profil: Mengembang sebesar `scale: 1.08` di dalam container yang di-clip (`overflow-hidden`).
    *   Social Icons Container: Bergeser naik (`y: 0` dari `y: 20`) and memudar masuk (`opacity: 1` dari `opacity: 0`).

5.  **Gallery Modal Transition**
    *   Latar Hitam: `opacity: 0` -> `opacity: 1` dengan `backdrop-blur` aktif.
    *   Gambar Konten: `scale: 0.9` -> `scale: 1` dengan efek transisi memantul lembut.

---

## 5. Kriteria Sukses & Kepatuhan SEO

*   **Responsive**: Mobile-first, diuji pada resolusi mobile (375px), tablet (768px), hingga desktop ultra-wide (1440px+).
*   **Performa & Aksesibilitas**: Penggunaan tag HTML semantik (`<header>`, `<main>`, `<section>`, `<footer>`), kontras warna tinggi, serta atribut `alt` lengkap pada gambar.
*   **SEO**: Judul halaman deskriptif ("Karang Taruna Safira Mangesti Raya - Membangun Solidaritas Pemuda"), meta deskripsi yang memikat, dan struktur heading `h1`, `h2`, `h3` yang logis.
