"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Users } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16 bg-gradient-to-br from-slate-50 via-slate-100 to-sky-100 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950 transition-colors duration-300">
      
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
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200/80 dark:bg-slate-800/80 border border-slate-300/50 dark:border-white/10 text-xs font-semibold text-secondary-sky dark:text-secondary-sky-light tracking-wide backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-accent-orange animate-pulse" />
              <span>KARANG TARUNA AKTIF & BERPRESTASI 2026</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-white"
            >
              Membangun Solidaritas & <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-sky dark:from-secondary-sky-light to-accent-orange">Kreativitas Pemuda</span> Safira Mangesti Raya
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium"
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
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold bg-accent-orange hover:bg-accent-orange-hover text-white shadow-lg shadow-accent-orange/20 transition-all hover:scale-105 hover:shadow-xl hover:shadow-accent-orange/30 group animate-none"
              >
                Lihat Kegiatan Kami
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
              <a
                href="#about"
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-2xl text-base font-bold glass-card text-slate-900 dark:text-white hover:bg-slate-200/50 dark:hover:bg-white/10 border border-slate-250/20 dark:border-white/10 hover:border-slate-350 dark:hover:border-white/20 transition-all hover:scale-105"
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
            <div className="relative w-full max-w-[450px] mx-auto aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-white/10">
              {/* Overlay shading */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent z-10" />
              {/* Main Hero Photo: High quality community image */}
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
                alt="Kegiatan Karang Taruna"
                className="absolute inset-0 w-full h-full object-cover"
              />
              
              {/* Floating stats card inside Hero */}
              <div className="absolute bottom-6 left-6 right-6 z-20 glass-card p-5 rounded-2xl border border-slate-250/20 dark:border-white/10 flex items-center justify-between shadow-xl">
                <div className="text-center w-1/3">
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">120+</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Anggota Aktif</p>
                </div>
                <div className="w-px h-8 bg-slate-200 dark:bg-white/10" />
                <div className="text-center w-1/3">
                  <p className="text-2xl font-extrabold text-secondary-sky">12+</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Program Kerja</p>
                </div>
                <div className="w-px h-8 bg-slate-200 dark:bg-white/10" />
                <div className="text-center w-1/3">
                  <p className="text-2xl font-extrabold text-accent-orange">100%</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">Kepedulian Warga</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
