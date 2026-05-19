"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "@/data/kartarData";
import GalleryModal from "@/components/GalleryModal";
import { Camera } from "lucide-react";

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
    <section id="gallery" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-secondary-sky-light uppercase tracking-widest px-3 py-1.5 rounded-full bg-slate-200 dark:bg-slate-900 border border-slate-300/50 dark:border-white/5 flex items-center gap-1.5 w-fit mx-auto">
            <Camera className="w-3.5 h-3.5 text-accent-orange" />
            Galeri Kegiatan
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            Dokumentasi Aksi Nyata Pemuda
          </h2>
          <p className="text-slate-555 dark:text-slate-400 font-medium text-sm">
            Kilas balik beberapa momentum kebersamaan warga dan aksi kemanusiaan pengurus Karang Taruna.
          </p>
        </div>

        {/* Filter Categories Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all border duration-200 focus:outline-none cursor-pointer ${
                filter === cat
                  ? 'bg-accent-orange border-accent-orange/40 text-white shadow-lg shadow-accent-orange/20 scale-105'
                  : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-white/5 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-350 dark:hover:border-white/10'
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
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-slate-900 cursor-pointer shadow-lg"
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
                  <span className="text-[10px] text-slate-300 font-bold">
                    {item.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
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
