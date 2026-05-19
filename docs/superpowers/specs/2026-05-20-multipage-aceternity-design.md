# Spesifikasi Desain: Karang Taruna Multipage & Premium Aceternity UI v1.0

Dokumen ini mendokumentasikan spesifikasi arsitektur, rute multipage, sistem tema gelap/terang, dan komponen UI premium (Floating Nav & Sparkles) dari Aceternity UI yang diterapkan pada situs **Karang Taruna Safira Mangesti Raya**.

---

## 1. Arsitektur Rute (Multipage App Router)

Proyek ini dimigrasi dari Single-Page Application (SPA) menjadi Multipage Application menggunakan Next.js App Router.

### Struktur Direktori Rute
Semua rute berada di dalam direktori `src/app/`:
*   `src/app/page.tsx` — Halaman Utama (Dashboard Teaser)
*   `src/app/about/page.tsx` — Halaman "Tentang Kami" (Sejarah, Visi, Misi)
*   `src/app/programs/page.tsx` — Halaman "Program Kerja" (6 Program Unggulan)
*   `src/app/agenda/page.tsx` — Halaman "Agenda Kegiatan" (Timeline)
*   `src/app/gallery/page.tsx` — Halaman "Galeri Foto" (Filterable Masonry + Modal Preview)
*   `src/app/pengurus/page.tsx` — Halaman "Struktur Pengurus" (Profil Kartu + Sosial Media)

### Navigasi & Tata Letak Global (`src/app/layout.tsx`)
Membungkus semua halaman untuk menyajikan komponen tetap:
1.  **ThemeProvider** — Manajemen state gelap/terang secara global.
2.  **FloatingNav** — Bilah menu melayang dengan indikator rute aktif dan Theme Toggle.
3.  **Footer** — Catatan kaki profesional, informasi kontak, dan alamat sekretariat.

---

## 2. Sistem Tema Gelap/Terang (Dark/Light Mode)

### Mekanisme Kontrol
Sistem diatur oleh `ThemeProvider` berbasis React Context yang:
1.  Membaca dan menyimpan preferensi pengguna (`theme = 'dark' | 'light'`) ke dalam `localStorage`.
2.  Mengaktifkan kelas `.dark` pada elemen `<html>` untuk memberi tahu Tailwind CSS v4.
3.  Menghindari efek kedipan layar saat memuat halaman pertama kali (*hydration flashing prevention*).

### Konfigurasi Warna Adaptif (Tailwind CSS v4)
*   **Warna Latar Belakang (Background)**:
    *   Dark Mode: `bg-slate-950` (`#020617`)
    *   Light Mode: `bg-slate-50` (`#f8fafc`)
*   **Warna Teks (Foreground)**:
    *   Dark Mode: `text-slate-200`
    *   Light Mode: `text-slate-900`
*   **Kartu Kaca (Glass Card & Floating Navbar)**:
    *   Dark Mode: `rgba(15, 23, 42, 0.75)` dengan border putih tipis `rgba(255, 255, 255, 0.08)`.
    *   Light Mode: `rgba(255, 255, 255, 0.8)` dengan border gelap tipis `rgba(15, 23, 42, 0.05)` dan bayangan lembut.

---

## 3. Komponen Premium Aceternity UI

### A. Floating Pill Navbar (`src/components/ui/FloatingNav.tsx`)
*   **Desain**: Bilah menu horizontal melayang (*pill-shaped container*) yang tersusun rapi di bagian atas tengah layar.
*   **Animasi Sorotan Aktif (Active Highlight)**: Latar belakang kapsul kecil melayang dengan efek blur tinggi menggunakan Framer Motion `layoutId="active-nav-bg"`, yang bergeser secara mulus di bawah menu saat rute berganti.
*   **Tombol Switcher**: Ikon Matahari/Bulan interaktif dengan animasi rotasi spring saat berpindah tema.

### B. Sparkles & Stars Canvas (`src/components/ui/SparklesCore.tsx`)
*   **Mekanisme**: Komponen berbasis HTML5 Canvas berukuran penuh (*full screen background*) dengan partikel bercahaya yang dianimasikan dengan metode `requestAnimationFrame`.
*   **Partikel**:
    *   Kecepatan lambat (perlahan-lahan melayang ke atas).
    *   Opasitas naik turun secara acak (berkedip bagai bintang malam).
*   **Radial Mask**: Latar belakang grid tipis dipadukan dengan radial gradient memudar agar grid dan partikel terfokus di bagian tengah halaman dan lembut di sisi tepian.

---

## 4. Animasi & Interaksi Pengguna

*   **Scrolling Transitions**: Setiap konten halaman dibungkus oleh pembungkus gerak `motion.div` dengan efek fading dan sliding ke atas untuk pengalaman transisi halaman yang modern.
*   **Teaser Dashboard (Halaman Utama)**: Kartu teaser di halaman utama memiliki animasi scaling spring saat disentuh mouse (*hover*) dan tombol CTA "Selengkapnya →" yang memicu efek geser ikon panah.
