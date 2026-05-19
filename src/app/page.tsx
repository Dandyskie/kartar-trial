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
            <p className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed">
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
                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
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
