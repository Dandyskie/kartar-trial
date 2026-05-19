# Landing Page Karang Taruna Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun landing page modern Karang Taruna Safira Mangesti Raya dengan performa premium, animasi halus, dan visual responsif menggunakan Next.js App Router, Tailwind CSS v4, Framer Motion, dan Lucide React.

**Architecture:** Menggunakan Pendekatan 1 (Data-Driven Componentized Architecture) di mana seluruh data disimpan di satu file data (`data/kartarData.ts`), elemen presentasi utama berupa React Server Components untuk optimalisasi SEO/LCP, sedangkan elemen interaktif (Navbar mobile, Framer Motion transitions, Gallery popup modal) dibungkus secara rapi dalam Client Components (`"use client"`).

**Tech Stack:** Next.js 15+ (App Router, TypeScript), Tailwind CSS v4, Framer Motion, Lucide React Icons.

---

### Task 1: Project Initialization & Dependency Installation

**Files:**
- Create: `package.json` (melalui npx)
- Modify: None

- [ ] **Step 1: Inisialisasi Project Next.js**
  Jalankan perintah inisialisasi Next.js dengan opsi default (TypeScript, App Router, ESLint, Src directory: No). Kita akan menginstal Tailwind v4 secara terpisah untuk penyesuaian optimal.
  Run: `npx -y create-next-app@latest ./ --ts --src-dir no --eslint --app --import-alias "@/*" --use-npm`
  Expected: Project Next.js terinisialisasi di folder saat ini.

- [ ] **Step 2: Install dependencies Framer Motion dan Lucide React**
  Instal paket animasi dan ikon.
  Run: `npm install framer-motion lucide-react`
  Expected: Instalasi sukses tanpa error.

- [ ] **Step 3: Commit inisialisasi**
  Run:
  ```bash
  git add package.json package-lock.json
  git commit -m "chore: initialize next.js typescript project with framer-motion and lucide-react"
  ```

---

### Task 2: Tailwind CSS v4 & Styling Configuration

**Files:**
- Create: None (modifikasi file bawaan Next.js)
- Modify: `app/globals.css`, `app/layout.tsx`

- [ ] **Step 1: Konfigurasi globals.css untuk Tailwind CSS v4**
  Ganti isi `app/globals.css` untuk menggunakan impor css modern Tailwind v4, mendefinisikan custom colors dan setting font default.
  Target Content: Ganti seluruh isi `app/globals.css` dengan kode di bawah.
  ```css
  @import "tailwindcss";

  @theme {
    --color-primary-dark: #020617;
    --color-primary-navy: #0f172a;
    --color-primary-light: #1e293b;
    --color-accent-orange: #f97316;
    --color-accent-orange-hover: #ea580c;
    --color-secondary-sky: #0ea5e9;
    --color-secondary-sky-light: #38bdf8;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--color-primary-dark);
    color: #f8fafc;
    font-family: var(--font-sans), system-ui, -apple-system, sans-serif;
    overflow-x: hidden;
  }

  /* Utility classes */
  .glass-card {
    background: rgba(30, 41, 59, 0.7);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .glass-navbar {
    background: rgba(15, 23, 42, 0.75);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }
  ```

- [ ] **Step 2: Modifikasi app/layout.tsx untuk SEO dan Font**
  Update metadata untuk SEO dan impor font Inter secara optimal.
  Target Content: Ganti isi `app/layout.tsx` secara keseluruhan.
  ```typescript
  import type { Metadata } from "next";
  import { Plus_Jakarta_Sans } from "next/font/google";
  import "./globals.css";

  const jakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    weight: ["400", "500", "600", "700", "800"],
  });

  export const metadata: Metadata = {
    title: "Karang Taruna Safira Mangesti Raya | Membangun Solidaritas & Kreativitas",
    description: "Wadah pemuda Safira Mangesti Raya untuk berkarya, berkontribusi, dan mempererat kebersamaan warga secara profesional, inovatif, dan mandiri.",
    keywords: ["Karang Taruna", "Safira Mangesti Raya", "Komunitas Pemuda", "Kegiatan Sosial", "Pemuda Kreatif"],
    authors: [{ name: "Karang Taruna Safira" }],
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="id" className="scroll-smooth">
        <body className={`${jakartaSans.variable} font-sans antialiased`}>
          {children}
        </body>
      </html>
    );
  }
  ```

- [ ] **Step 3: Commit Styling Config**
  Run:
  ```bash
  git add app/globals.css app/layout.tsx
  git commit -m "style: configure Tailwind v4 custom theme and root layout metadata"
  ```

---

### Task 3: Data Layer (`data/kartarData.ts`)

**Files:**
- Create: `data/kartarData.ts`
- Modify: None

- [ ] **Step 1: Buat data statis berkualitas tinggi dengan foto Unsplash**
  Isi `data/kartarData.ts` dengan data program, agenda, galeri, dan struktur organisasi yang realistis.
  ```typescript
  export interface Program {
    id: string;
    title: string;
    description: string;
    iconName: string;
    gradient: string;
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
    imageUrl: string;
    date: string;
  }

  export interface Pengurus {
    id: string;
    name: string;
    role: string;
    division: string;
    imageUrl: string;
    socials: {
      instagram?: string;
      linkedin?: string;
    };
  }

  export const programsList: Program[] = [
    {
      id: "prog-1",
      title: "Bakti Sosial",
      description: "Penyaluran sembako bulanan, santunan anak yatim, dan bantuan tanggap darurat bencana untuk warga yang membutuhkan.",
      iconName: "HeartHandshake",
      gradient: "from-rose-500/20 to-orange-500/20 border-rose-500/30"
    },
    {
      id: "prog-2",
      title: "Turnamen & Event",
      description: "Penyelenggaraan turnamen olahraga antar RT dan pentas seni menyambut hari kemerdekaan untuk memupuk sportivitas.",
      iconName: "Trophy",
      gradient: "from-amber-500/20 to-yellow-500/20 border-amber-500/30"
    },
    {
      id: "prog-3",
      title: "UMKM Pemuda",
      description: "Pemberdayaan dan pelatihan bisnis digital bagi wirausaha muda di lingkungan perumahan untuk meningkatkan kemandirian ekonomi.",
      iconName: "ShoppingBag",
      gradient: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30"
    },
    {
      id: "prog-4",
      title: "Posko Keamanan",
      description: "Sinergi ronda malam pemuda berkoordinasi dengan petugas keamanan perumahan demi ketertiban lingkungan yang aman.",
      iconName: "ShieldCheck",
      gradient: "from-blue-500/20 to-indigo-500/20 border-blue-500/30"
    },
    {
      id: "prog-5",
      title: "Edukasi Digital",
      description: "Pelatihan komputer dasar, desain grafis, dan pemanfaatan AI yang sehat bagi anak-anak serta remaja sekitar.",
      iconName: "Laptop",
      gradient: "from-purple-500/20 to-pink-500/20 border-purple-500/30"
    },
    {
      id: "prog-6",
      title: "Kerja Bakti Lingkungan",
      description: "Aksi bersih lingkungan perumahan secara berkala dan penghijauan taman perumahan demi kelestarian alam.",
      iconName: "Leaf",
      gradient: "from-green-500/20 to-emerald-500/20 border-green-500/30"
    }
  ];

  export const agendaList: Agenda[] = [
    {
      id: "agenda-1",
      date: "24 Mei 2026",
      title: "Rapat Bulanan & Pleno Program Kerja",
      status: "mendatang",
      description: "Evaluasi kegiatan triwulan pertama dan pemantapan panitia turnamen olahraga HUT RI."
    },
    {
      id: "agenda-2",
      date: "07 Juni 2026",
      title: "Kerja Bakti Akbar & Penanaman Pohon",
      status: "mendatang",
      description: "Aksi kolaborasi seluruh warga membersihkan saluran drainase utama dan menghias taman perumahan."
    },
    {
      id: "agenda-3",
      date: "17 Agustus 2026",
      title: "Puncak Perayaan HUT RI Ke-81",
      status: "mendatang",
      description: "Upacara bendera, berbagai macam perlombaan anak & dewasa, serta ditutup dengan panggung malam keakraban."
    },
    {
      id: "agenda-4",
      date: "12 April 2026",
      title: "Santunan Sosial & Buka Bersama Ramadan",
      status: "selesai",
      description: "Penyaluran paket sembako ke panti asuhan sekitar dan buka bersama seluruh pengurus serta tokoh masyarakat."
    },
    {
      id: "agenda-5",
      date: "01 Maret 2026",
      title: "Turnamen Futsal Karang Taruna Cup v2.0",
      status: "selesai",
      description: "Turnamen olahraga futsal antar RT di lapangan serbaguna perumahan yang diikuti oleh 8 tim tangguh."
    }
  ];

  export const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      title: "Aksi Bersih Lingkungan Sinergi Warga",
      category: "Sosial",
      imageUrl: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?q=80&w=800&auto=format&fit=crop",
      date: "05 Maret 2026"
    },
    {
      id: "gal-2",
      title: "Turnamen Bulutangkis Antar RT",
      category: "Olahraga",
      imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=800&auto=format&fit=crop",
      date: "15 Februari 2026"
    },
    {
      id: "gal-3",
      title: "Pengajian Remaja Masjid Istiqomah",
      category: "Agama",
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800&auto=format&fit=crop",
      date: "28 April 2026"
    },
    {
      id: "gal-4",
      title: "Workshop UMKM Digital Kreatif Pemuda",
      category: "Kreatif",
      imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=800&auto=format&fit=crop",
      date: "10 April 2026"
    },
    {
      id: "gal-5",
      title: "Penyaluran Sembako Ramadan 1447 H",
      category: "Sosial",
      imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop",
      date: "12 April 2026"
    },
    {
      id: "gal-6",
      title: "Pentas Seni Panggung Malam Keakraban",
      category: "Kreatif",
      imageUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=800&auto=format&fit=crop",
      date: "18 Agustus 2025"
    }
  ];

  export const pengurusList: Pengurus[] = [
    {
      id: "adm-1",
      name: "Rian Hidayat",
      role: "Ketua Karang Taruna",
      division: "Inti",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#", linkedin: "#" }
    },
    {
      id: "adm-2",
      name: "Siti Rahma",
      role: "Wakil Ketua",
      division: "Inti",
      imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#" }
    },
    {
      id: "adm-3",
      name: "Budi Pratama",
      role: "Sekretaris Umum",
      division: "Inti",
      imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#", linkedin: "#" }
    },
    {
      id: "adm-4",
      name: "Dian Safitri",
      role: "Bendahara Umum",
      division: "Inti",
      imageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#" }
    },
    {
      id: "adm-5",
      name: "Andi Wijaya",
      role: "Koordinator Hubungan Masyarakat",
      division: "Humas",
      imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#", linkedin: "#" }
    },
    {
      id: "adm-6",
      name: "Eka Saputra",
      role: "Koordinator Minat & Bakat",
      division: "Kreatif & Seni",
      imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#" }
    },
    {
      id: "adm-7",
      name: "Fajar Nugraha",
      role: "Koordinator Divisi Olahraga",
      division: "Olahraga",
      imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#", linkedin: "#" }
    },
    {
      id: "adm-8",
      name: "Laila Fitriani",
      role: "Koordinator Keagamaan & Sosial",
      division: "Sosial & Agama",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
      socials: { instagram: "#" }
    }
  ];
  ```

- [ ] **Step 2: Commit Data Layer**
  Run:
  ```bash
  git add data/kartarData.ts
  git commit -m "feat: implement data layer with comprehensive dummy data for Karang Taruna"
  ```

---

### Task 4: Interactive Navbar & Footer

**Files:**
- Create: `components/Navbar.tsx`, `components/Footer.tsx`
- Modify: None

- [ ] **Step 1: Buat Navbar dengan Mobile Hamburger dan Sticky Transition**
  Navbar menggunakan `"use client"`, Framer Motion untuk kelancaran mobile dropdown, dan glassmorphism saat discroll.
  ```typescript
  "use client";

  import { useState, useEffect } from "react";
  import { Menu, X, ArrowUpRight } from "lucide-react";
  import { motion, AnimatePresence } from "framer-motion";

  export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
      const handleScroll = () => {
        if (window.scrollY > 20) {
          setScrolled(true);
        } else {
          setScrolled(false);
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
      { name: "Beranda", href: "#home" },
      { name: "Tentang Kami", href: "#about" },
      { name: "Program", href: "#programs" },
      { name: "Agenda", href: "#agenda" },
      { name: "Galeri", href: "#gallery" },
      { name: "Pengurus", href: "#pengurus" },
    ];

    return (
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-navbar py-3 shadow-lg shadow-slate-950/10" : "bg-transparent py-5"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-orange to-secondary-sky flex items-center justify-center font-bold text-white shadow-md shadow-accent-orange/20">
                KT
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                SAFIRA <span className="text-secondary-sky">MANGES TI</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-300 hover:text-white hover:scale-105 transition-all duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden md:block">
              <a
                href="#agenda"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-accent-orange hover:bg-accent-orange-hover text-white transition-all duration-200 hover:scale-105 hover:shadow-lg hover:shadow-accent-orange/30 group"
              >
                Gabung Kegiatan
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Hamburger Button Mobile */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-xl text-slate-400 hover:text-white focus:outline-none transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden glass-navbar border-t border-white/5 absolute top-full left-0 right-0 overflow-hidden shadow-2xl"
            >
              <div className="px-4 pt-2 pb-6 space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
                <div className="pt-2 px-3">
                  <a
                    href="#agenda"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-base font-semibold bg-accent-orange hover:bg-accent-orange-hover text-white transition-all shadow-md shadow-accent-orange/20"
                  >
                    Gabung Kegiatan
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    );
  }
  ```

- [ ] **Step 2: Buat Footer Indah dengan Informasi Lengkap**
  Footer menyajikan tautan cepat, sosial media, info kontak, dan deskripsi singkat.
  ```typescript
  import { Mail, MapPin, Phone, Instagram, Linkedin, Heart } from "lucide-react";

  export default function Footer() {
    return (
      <footer className="relative bg-slate-950 border-t border-white/5 pt-20 pb-8 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            
            {/* Brand Column */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-orange to-secondary-sky flex items-center justify-center font-bold text-white shadow-md">
                  KT
                </div>
                <span className="font-extrabold text-lg tracking-tight text-white">
                  SAFIRA <span className="text-secondary-sky">MANGESTI</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed">
                Wadah resmi perjuangan kepemudaan untuk berkontribusi secara nyata bagi kemajuan sosial dan kemandirian warga Perumahan Safira Mangesti Raya.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors" aria-label="Instagram">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Tautan Cepat</h3>
              <ul className="space-y-3 text-sm">
                <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#programs" className="hover:text-white transition-colors">Program Kerja</a></li>
                <li><a href="#agenda" className="hover:text-white transition-colors">Agenda Terdekat</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Galeri Foto</a></li>
                <li><a href="#pengurus" className="hover:text-white transition-colors">Struktur Pengurus</a></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-4">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Hubungi Kami</h3>
              <ul className="space-y-3.5 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-secondary-sky shrink-0" />
                  <span>+62 812-3456-7890</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-secondary-sky shrink-0" />
                  <span>karangtaruna@safiramangesti.org</span>
                </li>
              </ul>
            </div>

            {/* Address Column */}
            <div className="space-y-4">
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Alamat Sekretariat</h3>
              <li className="flex items-start gap-3 text-sm list-none">
                <MapPin className="w-5 h-5 text-accent-orange shrink-0" />
                <span className="leading-relaxed">
                  Balai Pertemuan Warga, Perumahan Safira Mangesti Raya Blok A-1, Sukoharjo, Jawa Tengah, Indonesia.
                </span>
              </li>
            </div>

          </div>

          {/* Copyright Bottom */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <p>&copy; {new Date().getFullYear()} Karang Taruna Safira Mangesti Raya. Hak Cipta Dilindungi.</p>
            <p className="flex items-center gap-1">
              Dibuat dengan <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> untuk kebersamaan pemuda.
            </p>
          </div>
        </div>
      </footer>
    );
  }
  ```

- [ ] **Step 3: Commit Components**
  Run:
  ```bash
  git add components/Navbar.tsx components/Footer.tsx
  git commit -m "feat: implement premium sticky Navbar and modern Footer components"
  ```

---

### Task 5: Hero Section Component (`sections/Hero.tsx`)

**Files:**
- Create: `sections/Hero.tsx`
- Modify: None

- [ ] **Step 1: Buat Hero Section dengan Floating Blurs & Framer Motion**
  Membuat area hero interaktif, layout responsif dengan ilustrasi visual foto Unsplash bertema pemuda berkolaborasi.
  ```typescript
  "use client";

  import { motion } from "framer-motion";
  import { ArrowRight, Sparkles, Users } from "lucide-react";

  export default function Hero() {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950">
        
        {/* Floating Blur Effects */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-secondary-sky/15 rounded-full blur-3xl -z-10"
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-accent-orange/10 rounded-full blur-3xl -z-10"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Left Column */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-white/10 text-xs font-semibold text-secondary-sky-light tracking-wide backdrop-blur-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-accent-orange animate-pulse" />
                <span>KARANG TARUNA BERPRESTASI 2026</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white"
              >
                Membangun Solidaritas & <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-sky-light to-accent-orange">Kreativitas Pemuda</span> Safira Mangesti Raya
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg text-slate-350 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
              >
                Wadah pemuda untuk berkarya, berkontribusi secara nyata, dan mempererat tali silaturahmi serta kebersamaan warga demi kemajuan perumahan kita.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <a
                  href="#agenda"
                  className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold bg-accent-orange hover:bg-accent-orange-hover text-white shadow-lg shadow-accent-orange/20 transition-all hover:scale-105 hover:shadow-xl hover:shadow-accent-orange/30 group"
                >
                  Lihat Kegiatan Kami
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href="#about"
                  className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold glass-card text-white hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all hover:scale-105"
                >
                  <Users className="w-5 h-5 text-secondary-sky" />
                  Kenali Kami Lebih Dekat
                </a>
              </motion.div>
            </div>

            {/* Photo Right Column */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="lg:col-span-5 relative"
            >
              <div className="relative w-full max-w-[450px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                {/* Overlay shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent z-10" />
                {/* Main Hero Photo: High quality community image */}
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                  alt="Kegiatan Karang Taruna"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Floating stats card inside Hero */}
                <div className="absolute bottom-6 left-6 right-6 z-20 glass-card p-5 rounded-2xl border border-white/10 flex items-center justify-between shadow-xl">
                  <div className="text-center w-1/3">
                    <p className="text-2xl font-extrabold text-white">120+</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Anggota Aktif</p>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="text-center w-1/3">
                    <p className="text-2xl font-extrabold text-secondary-sky-light">12+</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Program Kerja</p>
                  </div>
                  <div className="w-px h-8 bg-white/10" />
                  <div className="text-center w-1/3">
                    <p className="text-2xl font-extrabold text-accent-orange">100%</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Kepedulian Warga</p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Commit Hero Section**
  Run:
  ```bash
  git add sections/Hero.tsx
  git commit -m "feat: implement stunning animated Hero section with floating blurs and stats badge"
  ```

---

### Task 6: About Section Component (`sections/About.tsx`)

**Files:**
- Create: `sections/About.tsx`
- Modify: None

- [ ] **Step 1: Buat About Section dengan Layout 2 Kolom, Sejarah, Visi, Misi**
  Layout kiri gambar, kanan teks. Menggunakan modern card design untuk Visi & Misi.
  ```typescript
  "use client";

  import { motion } from "framer-motion";
  import { CheckCircle2, Bookmark, Lightbulb, Compass } from "lucide-react";

  export default function About() {
    const missions = [
      "Mengadakan kegiatan positif yang mempererat kerukunan pemuda dan warga.",
      "Menumbuhkembangkan kewirausahaan mandiri berbasis teknologi informasi digital.",
      "Aktif menyelenggarakan aksi sosial berkala bagi warga yang membutuhkan.",
      "Membina akhlak mulia melalui program pembinaan rohani dan keagamaan."
    ];

    const cardVariants = {
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
    };

    return (
      <section id="about" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Image Left Column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={cardVariants}
              className="lg:col-span-5 relative"
            >
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=800&auto=format&fit=crop"
                  alt="Sejarah Karang Taruna"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-xl border border-white/10">
                  <p className="text-white font-bold text-sm">Sejak Tahun 2021</p>
                  <p className="text-xs text-slate-350">Berdiri dari inisiatif pemuda untuk mempererat silaturahmi perumahan.</p>
                </div>
              </div>
            </motion.div>

            {/* Text Right Column */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-accent-orange" />
                  Mengenal Karang Taruna
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Sejarah Singkat & Visi Misi Organisasi
                </h2>
              </div>

              <p className="text-slate-300 leading-relaxed font-medium">
                Karang Taruna Safira Mangesti Raya lahir dari tekad bulat pemuda untuk melahirkan perubahan positif di perumahan kita. Kami bertransformasi dari sekadar paguyuban menjadi roda penggerak sosial, ekonomi kreatif, dan budaya di lingkungan tempat tinggal kami.
              </p>

              {/* Visi & Misi Card Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Visi Card */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="glass-card p-6 rounded-2xl border border-white/10 relative overflow-hidden"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary-sky/10 border border-secondary-sky/20 flex items-center justify-center mb-4">
                    <Compass className="w-5 h-5 text-secondary-sky" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Visi Kami</h3>
                  <p className="text-sm text-slate-350 leading-relaxed font-medium">
                    Menjadikan Karang Taruna Safira Mangesti Raya wadah pemuda yang berkarakter, kreatif, mandiri, dan sigap berkontribusi demi masyarakat yang harmonis.
                  </p>
                </motion.div>

                {/* Misi Card */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={cardVariants}
                  className="glass-card p-6 rounded-2xl border border-white/10"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center mb-4">
                    <Lightbulb className="w-5 h-5 text-accent-orange" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">Misi Utama</h3>
                  <ul className="space-y-3.5">
                    {missions.map((mission, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs text-slate-350 leading-normal font-medium">
                        <CheckCircle2 className="w-4 h-4 text-accent-orange shrink-0 mt-0.5" />
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

              </div>
            </div>

          </div>
        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Commit About Section**
  Run:
  ```bash
  git add sections/About.tsx
  git commit -m "feat: implement About section with historical overview and detailed Vision/Mission cards"
  ```

---

### Task 7: Programs & Agenda Sections (`sections/Programs.tsx`, `sections/Agenda.tsx`)

**Files:**
- Create: `sections/Programs.tsx`, `sections/Agenda.tsx`
- Modify: None

- [ ] **Step 1: Buat Program Unggulan Section dengan Grid Cards**
  Mengambil program kerja dari `data/kartarData.ts` dan menampilkan ikon dinamis (HeartHandshake, Trophy, ShoppingBag, ShieldCheck, Laptop, Leaf) secara pintar dengan dynamic mappings.
  ```typescript
  "use client";

  import { motion } from "framer-motion";
  import { programsList } from "@/data/kartarData";
  import * as Icons from "lucide-react";

  export default function Programs() {
    return (
      <section id="programs" className="py-24 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-900 border border-white/5">
              Program Kerja
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              6 Program Unggulan Karang Taruna
            </h2>
            <p className="text-slate-400 font-medium text-sm leading-relaxed">
              Kami menyusun program kerja berkala secara matang untuk menjawab kebutuhan dan potensi pemuda di lingkungan perumahan Safira Mangesti Raya.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programsList.map((prog, index) => {
              // Dynamic Icon Mapping
              const IconComponent = (Icons as any)[prog.iconName];
              
              return (
                <motion.div
                  key={prog.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`p-8 rounded-2xl border bg-slate-900/60 backdrop-blur-md flex flex-col justify-between ${prog.gradient}`}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                    </div>
                    <h3 className="text-xl font-bold text-white">{prog.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed font-medium">
                      {prog.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Buat Agenda Kegiatan Section**
  Timeline vertikal/horisontal responsif, memisahkan program mendatang (warna aksen orange) dan program selesai (warna abu/biru muda).
  ```typescript
  "use client";

  import { motion } from "framer-motion";
  import { agendaList } from "@/data/kartarData";
  import { CalendarDays, CircleCheck, Compass } from "lucide-react";

  export default function Agenda() {
    return (
      <section id="agenda" className="py-24 bg-slate-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          {/* Section Title */}
          <div className="text-center mb-16 space-y-4">
            <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-950 border border-white/5">
              Jadwal & Agenda
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Agenda Kegiatan Mendatang & Selesai
            </h2>
            <p className="text-slate-400 font-medium text-sm">
              Ikuti dan berpartisipasilah dalam setiap aksi sosial, olahraga, dan rapat kerja kami selanjutnya.
            </p>
          </div>

          {/* Timeline Wrapper */}
          <div className="relative border-l border-white/10 pl-6 sm:pl-8 space-y-12">
            {agendaList.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Circle Icon Badge on Timeline line */}
                <span className={`absolute -left-[37px] sm:-left-[45px] top-1 w-7 h-7 rounded-full flex items-center justify-center border shadow ${
                  item.status === 'mendatang' 
                    ? 'bg-accent-orange border-accent-orange/40 text-white animate-pulse' 
                    : 'bg-slate-800 border-white/10 text-secondary-sky'
                }`}>
                  {item.status === 'mendatang' ? <CalendarDays className="w-3.5 h-3.5" /> : <CircleCheck className="w-3.5 h-3.5" />}
                </span>

                {/* Card Container */}
                <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-bold text-secondary-sky-light flex items-center gap-1.5">
                      <CalendarDays className="w-4 h-4 text-accent-orange" />
                      {item.date}
                    </span>
                    <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                      item.status === 'mendatang' 
                        ? 'bg-accent-orange/10 border-accent-orange/20 text-accent-orange' 
                        : 'bg-secondary-sky/10 border-secondary-sky/20 text-secondary-sky'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-350 text-sm leading-relaxed font-medium">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    );
  }
  ```

- [ ] **Step 3: Commit Programs & Agenda**
  Run:
  ```bash
  git add sections/Programs.tsx sections/Agenda.tsx
  git commit -m "feat: implement Programs grid and interactive Agenda timeline components"
  ```

---

### Task 8: Dynamic Gallery & Modal Preview Component (`sections/Gallery.tsx`, `components/GalleryModal.tsx`)

**Files:**
- Create: `sections/Gallery.tsx`, `components/GalleryModal.tsx`
- Modify: None

- [ ] **Step 1: Buat GalleryModal Component**
  Popup gambar berukuran penuh dengan visual premium dan tombol close interaktif.
  ```typescript
  "use client";

  import { motion, AnimatePresence } from "framer-motion";
  import { X } from "lucide-react";
  import { useEffect } from "react";

  interface GalleryModalProps {
    imageUrl: string | null;
    title: string | null;
    onClose: () => void;
  }

  export default function GalleryModal({ imageUrl, title, onClose }: GalleryModalProps) {
    
    // Prevent scrolling when modal is open
    useEffect(() => {
      if (imageUrl) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }
      return () => {
        document.body.style.overflow = "unset";
      };
    }, [imageUrl]);

    return (
      <AnimatePresence>
        {imageUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
            onClick={onClose}
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-4xl w-full aspect-video md:aspect-[16/10] bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-xl bg-slate-950/60 border border-white/10 text-slate-300 hover:text-white hover:bg-slate-900 transition-all shadow-md focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Main Image */}
              <img
                src={imageUrl}
                alt={title || "Foto Galeri"}
                className="w-full h-full object-cover"
              />

              {/* Detail Shading and Caption */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-6 sm:p-8 pt-20">
                {title && (
                  <h3 className="text-white font-bold text-lg sm:text-xl md:text-2xl leading-tight">
                    {title}
                  </h3>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
  ```

- [ ] **Step 2: Buat Gallery Section dengan Filter Kategori**
  Grid gallery responsif, filter tombol (Semua, Sosial, Olahraga, Agama, Kreatif) serta pemicu modal popup.
  ```typescript
  "use client";

  import { useState } from "react";
  import { motion } from "framer-motion";
  import { galleryItems } from "@/data/kartarData";
  import GalleryModal from "@/components/GalleryModal";
  import { Camera, Layers } from "lucide-react";

  type CategoryFilter = 'Semua' | 'Sosial' | 'Olahraga' | 'Agama' | 'Kreatif';

  export default function Gallery() {
    const [filter, setFilter] = useState<CategoryFilter>('Semua');
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [selectedTitle, setSelectedTitle] = useState<string | null>(null);

    const categories: CategoryFilter[] = ['Semua', 'Sosial', 'Olahraga', 'Agama', 'Kreatif'];

    const filteredItems = filter === 'Semua' 
      ? galleryItems 
      : galleryItems.filter(item => item.category === filter);

    return (
      <section id="gallery" className="py-24 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-900 border border-white/5 flex items-center gap-1.5 w-fit mx-auto">
              <Camera className="w-3.5 h-3.5 text-accent-orange" />
              Galeri Kegiatan
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Dokumentasi Aksi Nyata Pemuda
            </h2>
            <p className="text-slate-400 font-medium text-sm">
              Kilas balik beberapa momentum kebersamaan warga dan aksi kemanusiaan pengurus Karang Taruna.
            </p>
          </div>

          {/* Filter Categories Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border duration-200 focus:outline-none ${
                  filter === cat
                    ? 'bg-accent-orange border-accent-orange/40 text-white shadow-lg shadow-accent-orange/20 scale-105'
                    : 'bg-slate-900 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Gallery Items Grid */}
          <motion.div 
            layout 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-slate-900 cursor-pointer shadow-lg"
                onClick={() => {
                  setSelectedImage(item.imageUrl);
                  setSelectedTitle(item.title);
                }}
              >
                {/* Hover zoom image effect */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Interactive Overlay Info */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent-orange mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-white font-bold text-base leading-snug mb-0.5">
                    {item.title}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-bold">
                    {item.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* Gallery Interactive Popup Modal */}
        <GalleryModal
          imageUrl={selectedImage}
          title={selectedTitle}
          onClose={() => {
            setSelectedImage(null);
            setSelectedTitle(null);
          }}
        />
      </section>
    );
  }
  ```

- [ ] **Step 3: Commit Gallery System**
  Run:
  ```bash
  git add components/GalleryModal.tsx sections/Gallery.tsx
  git commit -m "feat: implement responsive filterable Gallery with premium Backdrop-Blur Modal viewer"
  ```

---

### Task 9: Organization Section Component (`sections/Organization.tsx`)

**Files:**
- Create: `sections/Organization.tsx`
- Modify: None

- [ ] **Step 1: Buat Struktur Pengurus Section**
  Cards profile responsif lengkap dengan hover animation (zoom-in internal), social icons (instagram & linkedin) yang meluncur masuk secara anggun.
  ```typescript
  "use client";

  import { motion } from "framer-motion";
  import { pengurusList } from "@/data/kartarData";
  import { Instagram, Linkedin, UsersRound } from "lucide-react";

  export default function Organization() {
    return (
      <section id="pengurus" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-950 border border-white/5 flex items-center gap-1.5 w-fit mx-auto">
              <UsersRound className="w-3.5 h-3.5 text-accent-orange" />
              Struktur Organisasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Pengurus Inti & Koordinator Divisi
            </h2>
            <p className="text-slate-400 font-medium text-sm leading-relaxed">
              Sinergi pemuda profesional yang berdedikasi tinggi untuk memimpin, melayani, dan merealisasikan program kerja Karang Taruna Safira Mangesti Raya.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pengurusList.map((staf, index) => (
              <motion.div
                key={staf.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group glass-card rounded-2xl overflow-hidden border border-white/10 shadow-lg text-center"
              >
                {/* Photo Wrapper with Overflow Hidden for internal zoom */}
                <div className="relative aspect-[1/1.15] overflow-hidden bg-slate-850">
                  <img
                    src={staf.imageUrl}
                    alt={staf.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  
                  {/* Floating Action Socials on Hover */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3.5">
                    {staf.socials.instagram && (
                      <motion.a
                        whileHover={{ scale: 1.15 }}
                        href={staf.socials.instagram}
                        className="w-10 h-10 rounded-xl bg-white text-slate-950 flex items-center justify-center shadow-lg transition-transform duration-200"
                        aria-label={`${staf.name} Instagram`}
                      >
                        <Instagram className="w-5 h-5" />
                      </motion.a>
                    )}
                    {staf.socials.linkedin && (
                      <motion.a
                        whileHover={{ scale: 1.15 }}
                        href={staf.socials.linkedin}
                        className="w-10 h-10 rounded-xl bg-white text-slate-950 flex items-center justify-center shadow-lg transition-transform duration-200"
                        aria-label={`${staf.name} LinkedIn`}
                      >
                        <Linkedin className="w-5 h-5" />
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Profile detail */}
                <div className="p-6">
                  <span className="text-[9px] font-extrabold uppercase tracking-widest text-secondary-sky-light px-2.5 py-1 rounded-full bg-secondary-sky/5 border border-secondary-sky/10 inline-block mb-2.5">
                    {staf.division}
                  </span>
                  <h3 className="text-white font-bold text-base leading-tight mb-1">{staf.name}</h3>
                  <p className="text-slate-400 text-xs font-semibold leading-normal">{staf.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    );
  }
  ```

- [ ] **Step 2: Commit Organization Component**
  Run:
  ```bash
  git add sections/Organization.tsx
  git commit -m "feat: implement Organization profile section with springy zoom photocard and social links"
  ```

---

### Task 10: Root Page Assembly & Local Verification

**Files:**
- Modify: `app/page.tsx`
- Test: Local compilation and build

- [ ] **Step 1: Rakit semua section di app/page.tsx**
  Ganti isi `app/page.tsx` untuk mengimpor dan menyusun seluruh modular sections secara urut: Navbar, Hero, About, Programs, Agenda, Gallery, Organization, dan Footer.
  Target Content: Ganti isi `app/page.tsx` secara keseluruhan.
  ```typescript
  import Navbar from "@/components/Navbar";
  import Hero from "@/sections/Hero";
  import About from "@/sections/About";
  import Programs from "@/sections/Programs";
  import Agenda from "@/sections/Agenda";
  import Gallery from "@/sections/Gallery";
  import Organization from "@/sections/Organization";
  import Footer from "@/components/Footer";

  export default function Home() {
    return (
      <>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Programs />
          <Agenda />
          <Gallery />
          <Organization />
        </main>
        <Footer />
      </>
    );
  }
  ```

- [ ] **Step 2: Uji kompilasi build produksi Next.js**
  Jalankan build Next.js lokal untuk memastikan semua TypeScript types dan dynamic modules lulus kompilasi tanpa satu pun warning/error.
  Run: `npm run build`
  Expected: Kompilasi sukses, menghasilkan folder `.next` yang siap dideploy.

- [ ] **Step 3: Commit dan selesaikan**
  Run:
  ```bash
  git add app/page.tsx
  git commit -m "feat: assemble landing page components and verify static page compilation successfully"
  ```
