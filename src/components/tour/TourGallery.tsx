'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMaximize2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import { TourData } from '@/i18n/types';
import { EASE_SMOOTH } from '@/lib/constants';

interface TourGalleryProps {
  tour: TourData;
}

export default function TourGallery({ tour }: TourGalleryProps) {
  const { lang } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);

  if (tour.gallery.length <= 1) return null;

  const next = () => selected !== null && setSelected((selected + 1) % tour.gallery.length);
  const prev = () => selected !== null && setSelected((selected - 1 + tour.gallery.length) % tour.gallery.length);

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {tour.gallery.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: EASE_SMOOTH }}
            className="overflow-hidden rounded-xl cursor-pointer relative group"
            onClick={() => setSelected(i)}
            whileHover={{ scale: 1.02 }}
          >
            <div className="absolute inset-0 bg-wild-cyan/0 group-hover:bg-wild-cyan/10 transition-all duration-500 z-10 rounded-xl" />
            <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="text-white bg-black/40 rounded-full p-2 backdrop-blur-sm">
                <FiMaximize2 size={14} />
              </span>
            </div>
            <img
              src={img}
              alt={`${tour.title[lang]} - ${i + 1}`}
              className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-wild-dark/98 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setSelected(null); }}
              className="absolute top-4 right-4 text-white/70 p-2 hover:bg-white/10 rounded-full transition-colors z-30"
            >
              <FiX size={28} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 text-white/70 p-3 hover:bg-white/10 rounded-full transition-colors z-30"
            >
              <FiChevronLeft size={32} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 text-white/70 p-3 hover:bg-white/10 rounded-full transition-colors z-30"
            >
              <FiChevronRight size={32} />
            </button>
            <motion.img
              key={selected}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease: EASE_SMOOTH }}
              src={tour.gallery[selected]}
              alt={`${tour.title[lang]} - ${selected + 1}`}
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
