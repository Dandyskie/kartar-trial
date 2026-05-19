# Multipage & Premium Aceternity UI Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengubah landing page Karang Taruna menjadi multipage, melengkapinya dengan Floating Pill Navbar, sistem gelap/terang, dan efek partikel bintang Sparkles dari Aceternity UI yang premium.

**Architecture:** Memanfaatkan Next.js App Router untuk subpages, mengintegrasikan context state global untuk ThemeProvider, dan merender canvas partikel mengambang interaktif serta navigasi melayang berbasis Framer Motion yang hemat daya.

**Tech Stack:** Next.js App Router (TypeScript), Tailwind CSS v4, Framer Motion, Lucide Icons, HTML5 Canvas.

---

### Task 1: Theme State Management & ThemeProvider

**Files:**
- Create: `src/components/ThemeProvider.tsx`

- [ ] **Step 1: Buat file ThemeProvider**
  Tulis kode untuk React Context dan Hook ThemeProvider di `src/components/ThemeProvider.tsx`:
  ```tsx
  "use client";

  import React, { createContext, useContext, useEffect, useState } from "react";

  type Theme = "dark" | "light";

  interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
  }

  const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

  export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
      const savedTheme = localStorage.getItem("kartar-theme") as Theme;
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      
      const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
      setTheme(initialTheme);
      
      if (initialTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      setMounted(true);
    }, []);

    const toggleTheme = () => {
      const nextTheme = theme === "dark" ? "light" : "dark";
      setTheme(nextTheme);
      localStorage.setItem("kartar-theme", nextTheme);

      if (nextTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    };

    if (!mounted) {
      // Mencegah kedipan saat loading awal
      return <div className="opacity-0 bg-slate-950 min-h-screen transition-opacity duration-300" />;
    }

    return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        {children}
      </ThemeContext.Provider>
    );
  }

  export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
      throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
  }
  ```

- [ ] **Step 2: Commit**
  ```bash
  git add src/components/ThemeProvider.tsx
  git commit -m "feat: add global ThemeProvider for dark/light mode switcher"
  ```

---

### Task 2: Aceternity Sparkles Component

**Files:**
- Create: `src/components/ui/SparklesCore.tsx`

- [ ] **Step 1: Buat komponen SparklesCore**
  Tulis komponen canvas bintang-bintang mengambang di `src/components/ui/SparklesCore.tsx`:
  ```tsx
  "use client";

  import React, { useRef, useEffect } from "react";
  import { useTheme } from "@/components/ThemeProvider";

  interface Particle {
    x: number;
    y: number;
    size: number;
    speedY: number;
    opacity: number;
    fadeSpeed: number;
  }

  export default function SparklesCore() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const { theme } = useTheme();

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      let animationFrameId: number;
      let particles: Particle[] = [];
      const particleCount = 75;

      const resizeCanvas = () => {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      };

      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      // Inisialisasi partikel bintang
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedY: -(Math.random() * 0.4 + 0.1),
          opacity: Math.random(),
          fadeSpeed: Math.random() * 0.015 + 0.005,
        });
      }

      const animate = () => {
        if (!ctx || !canvas) return;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Atur warna bintang adaptif tema
        const sparkleColor = theme === "dark" 
          ? "rgba(255, 255, 255, " 
          : "rgba(14, 165, 233, "; // Warna langit sky biru di siang hari

        particles.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `${sparkleColor}${p.opacity})`;
          ctx.fill();

          // Update posisi melayang ke atas
          p.y += p.speedY;
          
          // Efek berkedip (twinkle)
          p.opacity += p.fadeSpeed;
          if (p.opacity > 0.95 || p.opacity < 0.05) {
            p.fadeSpeed = -p.fadeSpeed;
          }

          // Reset jika keluar layar
          if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
          }
        });

        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        window.removeEventListener("resize", resizeCanvas);
        cancelAnimationFrame(animationFrameId);
      };
    }, [theme]);

    return (
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300"
      />
    );
  }
  ```

- [ ] **Step 2: Commit**
  ```bash
  git add src/components/ui/SparklesCore.tsx
  git commit -m "feat: implement SparklesCore HTML5 Canvas particle component"
  ```

---

### Task 3: Floating Dock Navbar Component

**Files:**
- Create: `src/components/ui/FloatingNav.tsx`
- Delete: `src/components/Navbar.tsx`

- [ ] **Step 1: Buat FloatingNav**
  Tulis komponen navigasi kapsul melayang yang dilengkapi Theme Toggle di `src/components/ui/FloatingNav.tsx`:
  ```tsx
  "use client";

  import React from "react";
  import { motion } from "framer-motion";
  import Link from "next/link";
  import { usePathname } from "next/navigation";
  import { useTheme } from "@/components/ThemeProvider";
  import { Home, Compass, Trophy, CalendarDays, Image, UsersRound, Sun, Moon } from "lucide-react";

  export default function FloatingNav() {
    const pathname = usePathname();
    const { theme, toggleTheme } = useTheme();

    const navItems = [
      { name: "Beranda", href: "/", icon: Home },
      { name: "Tentang", href: "/about", icon: Compass },
      { name: "Program", href: "/programs", icon: Trophy },
      { name: "Agenda", href: "/agenda", icon: CalendarDays },
      { name: "Galeri", href: "/gallery", icon: Image },
      { name: "Pengurus", href: "/pengurus", icon: UsersRound },
    ];

    return (
      <div className="fixed top-6 inset-x-0 z-50 flex justify-center px-4">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="flex items-center gap-1.5 sm:gap-2 px-4 py-2.5 rounded-full border bg-white/70 dark:bg-slate-900/70 border-slate-200/50 dark:border-white/10 backdrop-blur-xl shadow-xl shadow-slate-950/5 dark:shadow-slate-950/20"
        >
          {/* Logo kecil */}
          <Link href="/" className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-orange to-secondary-sky flex items-center justify-center font-extrabold text-[10px] text-white shadow shadow-accent-orange/20 mr-1.5 shrink-0">
            KT
          </Link>

          {/* Menu Items */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-2.5 sm:px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                    isActive 
                      ? "text-slate-950 dark:text-white" 
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
                  }`}
                >
                  {/* Active background capsule animation */}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-bg"
                      className="absolute inset-0 bg-slate-200/60 dark:bg-slate-800/80 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden md:inline">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="w-px h-6 bg-slate-200 dark:bg-white/10 mx-1.5" />

          {/* Theme Toggle Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-yellow-400 border border-slate-200/50 dark:border-white/5 transition-all shadow-sm cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </motion.button>
        </motion.div>
      </div>
    );
  }
  ```

- [ ] **Step 2: Hapus Navbar lama**
  ```bash
  rm src/components/Navbar.tsx
  ```

- [ ] **Step 3: Commit**
  ```bash
  git add src/components/ui/FloatingNav.tsx
  git commit -m "feat: implement FloatingNav with active highlight & theme toggle"
  ```

---

### Task 4: Next.js Layout Integration

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Update Root Layout**
  Ganti `src/app/layout.tsx` dengan pembungkus ThemeProvider global dan integrasi navigasi baru:
  ```tsx
  import type { Metadata } from "next";
  import { Plus_Jakarta_Sans } from "next/font/google";
  import "./globals.css";
  import { ThemeProvider } from "@/components/ThemeProvider";
  import FloatingNav from "@/components/ui/FloatingNav";
  import SparklesCore from "@/components/ui/SparklesCore";
  import Footer from "@/components/Footer";

  const jakartaSans = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-sans",
    weight: ["400", "500", "600", "700", "800"],
  });

  export const metadata: Metadata = {
    title: "Karang Taruna Safira Mangesti Raya | Membangun Solidaritas & Kreativitas",
    description: "Wadah pemuda Safira Mangesti Raya untuk berkarya, berkontribusi secara nyata, dan mempererat kebersamaan warga secara profesional, inovatif, dan mandiri.",
    keywords: ["Karang Taruna", "Safira Mangesti Raya", "Komunitas Pemuda", "Kegiatan Sosial", "Pemuda Kreatif"],
    authors: [{ name: "Karang Taruna Safira" }],
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="id" className="scroll-smooth" style={{ colorScheme: "dark" }}>
        <body className={`${jakartaSans.variable} font-sans antialiased bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 relative min-h-screen flex flex-col justify-between`}>
          <ThemeProvider>
            <SparklesCore />
            <FloatingNav />
            <div className="flex-1 w-full pt-28">
              {children}
            </div>
            <Footer />
          </ThemeProvider>
        </body>
      </html>
    );
  }
  ```

- [ ] **Step 2: Commit**
  ```bash
  git add src/app/layout.tsx
  git commit -m "feat: integrate ThemeProvider and FloatingNav in root layout"
  ```

---

### Task 5: Multipage Routing Layout Setup

**Files:**
- Create: `src/app/about/page.tsx`
- Create: `src/app/programs/page.tsx`
- Create: `src/app/agenda/page.tsx`
- Create: `src/app/gallery/page.tsx`
- Create: `src/app/pengurus/page.tsx`

- [ ] **Step 1: Buat Rute Tentang Kami (`src/app/about/page.tsx`)**
  ```tsx
  import About from "@/sections/About";

  export default function AboutPage() {
    return (
      <div className="py-8 relative z-10">
        <About />
      </div>
    );
  }
  ```

- [ ] **Step 2: Buat Rute Program (`src/app/programs/page.tsx`)**
  ```tsx
  import Programs from "@/sections/Programs";

  export default function ProgramsPage() {
    return (
      <div className="py-8 relative z-10">
        <Programs />
      </div>
    );
  }
  ```

- [ ] **Step 3: Buat Rute Agenda (`src/app/agenda/page.tsx`)**
  ```tsx
  import Agenda from "@/sections/Agenda";

  export default function AgendaPage() {
    return (
      <div className="py-8 relative z-10">
        <Agenda />
      </div>
    );
  }
  ```

- [ ] **Step 4: Buat Rute Galeri (`src/app/gallery/page.tsx`)**
  ```tsx
  import Gallery from "@/sections/Gallery";

  export default function GalleryPage() {
    return (
      <div className="py-8 relative z-10">
        <Gallery />
      </div>
    );
  }
  ```

- [ ] **Step 5: Buat Rute Struktur Pengurus (`src/app/pengurus/page.tsx`)**
  ```tsx
  import Organization from "@/sections/Organization";

  export default function PengurusPage() {
    return (
      <div className="py-8 relative z-10">
        <Organization />
      </div>
    );
  }
  ```

- [ ] **Step 6: Commit**
  ```bash
  git add src/app/about/page.tsx src/app/programs/page.tsx src/app/agenda/page.tsx src/app/gallery/page.tsx src/app/pengurus/page.tsx
  git commit -m "feat: set up multipage App Router folders and render full sections"
  ```

---

### Task 6: Overview Dashboard on Main Home Route

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Redesign halaman utama**
  Tulis kode untuk Halaman Utama `/` di `src/app/page.tsx` yang terdiri atas Hero dan Dashboard Teaser:
  ```tsx
  "use client";

  import Hero from "@/sections/Hero";
  import Link from "next/link";
  import { motion } from "framer-motion";
  import { ArrowRight, Compass, Trophy, CalendarDays, Image, UsersRound } from "lucide-react";

  export default function Home() {
    const teasers = [
      {
        title: "Tentang Kami",
        desc: "Kenali perjuangan, visi, misi, dan sejarah berdirinya perkumpulan pemuda di Safira Mangesti Raya.",
        href: "/about",
        icon: Compass,
        color: "group-hover:text-blue-500",
        border: "hover:border-blue-500/30"
      },
      {
        title: "Program Kerja",
        desc: "Eksplorasi 6 program unggulan pemuda, mulai dari Bakti Sosial hingga Edukasi Digital.",
        href: "/programs",
        icon: Trophy,
        color: "group-hover:text-amber-500",
        border: "hover:border-amber-500/30"
      },
      {
        title: "Jadwal & Agenda",
        desc: "Lihat kalender kegiatan sosial, kerja bakti akbar, dan turnamen olahraga mendatang.",
        href: "/agenda",
        icon: CalendarDays,
        color: "group-hover:text-rose-500",
        border: "hover:border-rose-500/30"
      },
      {
        title: "Dokumentasi Galeri",
        desc: "Intip momentum kebersamaan warga dan aksi nyata sosial di galeri foto interaktif kami.",
        href: "/gallery",
        icon: Image,
        color: "group-hover:text-emerald-500",
        border: "hover:border-emerald-500/30"
      },
      {
        title: "Struktur Pengurus",
        desc: "Sinergi kepemimpinan pemuda profesional yang menggerakkan program kerja organisasi.",
        href: "/pengurus",
        icon: UsersRound,
        color: "group-hover:text-purple-500",
        border: "hover:border-purple-500/30"
      }
    ];

    return (
      <div className="relative z-10 w-full">
        {/* Full Hero Screen */}
        <Hero />

        {/* Dashboard Teaser Grid */}
        <section className="py-24 bg-slate-900/40 dark:bg-slate-950/40 border-t border-slate-200/50 dark:border-white/5 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-200 dark:bg-slate-900 border border-slate-300/50 dark:border-white/5">
                Dashboard Portal
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                Telusuri Layanan & Kegiatan Pemuda
              </h2>
              <p className="text-slate-555 dark:text-slate-400 font-medium text-sm leading-relaxed">
                Pilih menu di bawah ini untuk melihat detail aksi sosial, program inovasi, dan profil pengurus secara mendalam.
              </p>
            </div>

            {/* Grid Kartu Teaser */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teasers.map((t, idx) => {
                const Icon = t.icon;
                
                return (
                  <motion.div
                    key={t.href}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    whileHover={{ y: -6 }}
                    className={`group p-8 rounded-3xl border bg-white/70 dark:bg-slate-900/40 border-slate-200/50 dark:border-white/5 backdrop-blur-md flex flex-col justify-between shadow-sm hover:shadow-lg dark:hover:shadow-black/25 transition-all duration-300 ${t.border}`}
                  >
                    <div className="space-y-4">
                      {/* Icon Wrap */}
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/50 dark:border-white/5 flex items-center justify-center shadow-inner">
                        <Icon className={`w-5 h-5 text-slate-700 dark:text-white transition-colors duration-300 ${t.color}`} />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.title}</h3>
                      <p className="text-slate-555 dark:text-slate-400 text-sm leading-relaxed font-medium">
                        {t.desc}
                      </p>
                    </div>

                    <div className="pt-6">
                      <Link
                        href={t.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-orange hover:text-accent-orange-hover transition-colors duration-200 group-hover:scale-105"
                      >
                        Selengkapnya
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </section>
      </div>
    );
  }
  ```

- [ ] **Step 2: Commit**
  ```bash
  git add src/app/page.tsx
  git commit -m "feat: redesign page.tsx with full portal teaser dashboard"
  ```

---

### Task 7: Theme Adaptive CSS styling adjustments

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/sections/About.tsx`
- Modify: `src/sections/Programs.tsx`
- Modify: `src/sections/Agenda.tsx`
- Modify: `src/sections/Gallery.tsx`
- Modify: `src/sections/Organization.tsx`

- [ ] **Step 1: Sesuaikan styles di `src/app/globals.css`**
  Perbarui `src/app/globals.css` untuk warna latar belakang dan kartu agar otomatis responsif terhadap tema gelap dan terang:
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
    transition: background-color 0.3s ease, color 0.3s ease;
  }

  /* Utility classes adaptif dark/light mode */
  .glass-card {
    background: rgba(255, 255, 255, 0.7);
    border: 1px solid rgba(15, 23, 42, 0.05);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.02);
  }

  .dark .glass-card {
    background: rgba(15, 23, 42, 0.6);
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
  }

  /* Scrollbar custom */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: #0f172a;
  }

  .dark ::-webkit-scrollbar-track {
    background: #020617;
  }

  ::-webkit-scrollbar-thumb {
    background: #1e293b;
    border-radius: 4px;
  }

  .dark ::-webkit-scrollbar-thumb {
    background: #1e293b;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #334155;
  }
  ```

- [ ] **Step 2: Sesuaikan About Section Background (`src/sections/About.tsx`)**
  Ubah latar belakang About section agar tidak *hardcoded* gelap di mode terang. Ganti seksi `.py-24 bg-slate-900` menjadi `.py-24 bg-transparent`.

- [ ] **Step 3: Sesuaikan Sections lainnya (`src/sections/Programs.tsx`, `src/sections/Agenda.tsx`, `src/sections/Gallery.tsx`, `src/sections/Organization.tsx`)**
  Sesuaikan semua `bg-slate-950` atau `bg-slate-900` menjadi `bg-transparent` karena warna dasarnya telah ditangani oleh pembungkus global Next.js layout, menjaga partikel canvas Sparkles tetap kelihatan di bawahnya!

- [ ] **Step 4: Commit**
  ```bash
  git add src/app/globals.css src/sections/About.tsx src/sections/Programs.tsx src/sections/Agenda.tsx src/sections/Gallery.tsx src/sections/Organization.tsx
  git commit -m "style: apply theme-adaptive background adjustments and CSS variables"
  ```

---

### Task 8: Verification & Compilation Test

- [ ] **Step 1: Jalankan kompilasi Next.js**
  Jalankan perintah `npm run build` di terminal.
  Pastikan build berhasil dan tidak ada error tipe data TypeScript maupun CSS import.

- [ ] **Step 2: Commit**
  ```bash
  git commit --allow-empty -m "chore: verify build compilation successfully"
  ```
