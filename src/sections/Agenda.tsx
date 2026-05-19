"use client";

import { motion } from "framer-motion";
import { agendaList } from "@/data/kartarData";
import { CalendarDays, CircleCheck } from "lucide-react";

export default function Agenda() {
  return (
    <section id="agenda" className="py-24 bg-transparent relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Title */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-200 dark:bg-slate-950 border border-slate-300/50 dark:border-white/5">
            Jadwal & Agenda
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Agenda Kegiatan Mendatang & Selesai
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">
            Ikuti dan berpartisipasilah dalam setiap aksi sosial, olahraga, dan rapat kerja kami selanjutnya.
          </p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative border-l border-slate-200 dark:border-white/10 pl-6 sm:pl-8 space-y-12">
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
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-white/10 text-secondary-sky'
              }`}>
                {item.status === 'mendatang' ? <CalendarDays className="w-3.5 h-3.5" /> : <CircleCheck className="w-3.5 h-3.5" />}
              </span>

              {/* Card Container */}
              <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-250/20 dark:border-white/10 shadow-xl">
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
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-medium">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
