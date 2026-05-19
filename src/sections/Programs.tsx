"use client";

import { motion } from "framer-motion";
import { programsList } from "@/data/kartarData";
import * as Icons from "lucide-react";

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-200 dark:bg-slate-900 border border-slate-300/50 dark:border-white/5">
            Program Kerja
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            6 Program Unggulan Karang Taruna
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm leading-relaxed">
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
                className={`p-8 rounded-2xl border glass-card flex flex-col justify-between ${prog.gradient}`}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200/50 dark:border-white/10 flex items-center justify-center">
                    {IconComponent && <IconComponent className="w-6 h-6 text-slate-900 dark:text-white" />}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{prog.title}</h3>
                  <p className="text-slate-555 dark:text-slate-400 text-sm leading-relaxed font-medium">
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
