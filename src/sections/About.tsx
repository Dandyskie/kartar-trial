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
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } }
  };

  return (
    <section id="about" className="py-24 bg-transparent relative">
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
                <p className="text-xs text-slate-300">Berdiri dari inisiatif pemuda untuk mempererat silaturahmi perumahan.</p>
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
