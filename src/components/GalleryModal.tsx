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
