"use client";

import { motion } from "framer-motion";
import { pengurusList } from "@/data/kartarData";
import { UsersRound } from "lucide-react";

export default function Organization() {
  return (
    <section id="pengurus" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-200 dark:bg-slate-950 border border-slate-300/50 dark:border-white/5 flex items-center gap-1.5 w-fit mx-auto">
            <UsersRound className="w-3.5 h-3.5 text-accent-orange" />
            Struktur Organisasi
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Pengurus Inti & Koordinator Divisi
          </h2>
          <p className="text-slate-555 dark:text-slate-400 font-medium text-sm leading-relaxed">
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
              className="group glass-card rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-lg text-center"
            >
              {/* Photo Wrapper with Overflow Hidden for internal zoom */}
              <div className="relative aspect-[1/1.15] overflow-hidden bg-slate-100 dark:bg-slate-850">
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
                      <svg className="w-5 h-5 text-slate-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </motion.a>
                  )}
                  {staf.socials.linkedin && (
                    <motion.a
                      whileHover={{ scale: 1.15 }}
                      href={staf.socials.linkedin}
                      className="w-10 h-10 rounded-xl bg-white text-slate-950 flex items-center justify-center shadow-lg transition-transform duration-200"
                      aria-label={`${staf.name} LinkedIn`}
                    >
                      <svg className="w-5 h-5 text-slate-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Profile detail */}
              <div className="p-6">
                <span className="text-[9px] font-extrabold uppercase tracking-widest text-secondary-sky-light px-2.5 py-1 rounded-full bg-secondary-sky/5 border border-secondary-sky/10 inline-block mb-2.5">
                  {staf.division}
                </span>
                <h3 className="text-slate-900 dark:text-white font-bold text-base leading-tight mb-1">{staf.name}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold leading-normal">{staf.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
