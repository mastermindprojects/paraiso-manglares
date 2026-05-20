'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import { galleryImages } from '@/data/gallery';
import SectionTitle from '@/components/ui/SectionTitle';
import { EASE_SMOOTH } from '@/lib/constants';

export default function Gallery() {
  const { lang, t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);

  const next = () => selected !== null && setSelected((selected + 1) % galleryImages.length);
  const prev = () => selected !== null && setSelected((selected - 1 + galleryImages.length) % galleryImages.length);

  return (
    <section className="relative py-16 md:py-24 bg-wild-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t.gallery.title} subtitle={t.gallery.subtitle} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
          }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4"
        >
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, scale: 0.9, y: 20 },
                visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: EASE_SMOOTH } },
              }}
              className={`overflow-hidden rounded-xl cursor-pointer relative group ${
                i === 1 ? 'row-span-2' : ''
              }`}
              onClick={() => setSelected(i)}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-wild-cyan/0 group-hover:bg-wild-cyan/10 transition-all duration-500 z-10 rounded-xl" />
              <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-white bg-black/40 rounded-full p-2 backdrop-blur-sm">
                  <FiMaximize2 size={16} />
                </span>
              </div>
              <div className="absolute inset-0 ring-1 ring-white/5 rounded-xl z-10 pointer-events-none" />
              <img
                src={img.src}
                alt={img.alt[lang]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ aspectRatio: i === 1 ? '3/4' : '4/3' }}
              />
            </motion.div>
          ))}
        </motion.div>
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
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={(e) => { e.stopPropagation(); setSelected(null); }}
              className="absolute top-4 right-4 text-white/70 p-2 hover:bg-white/10 rounded-full transition-colors z-30"
            >
              <FiX size={28} />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 text-white/70 p-3 hover:bg-white/10 rounded-full transition-colors z-30"
            >
              <FiChevronLeft size={32} />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 text-white/70 p-3 hover:bg-white/10 rounded-full transition-colors z-30"
            >
              <FiChevronRight size={32} />
            </motion.button>

            <motion.div
              key={selected}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.4, ease: EASE_SMOOTH }}
              className="max-w-5xl max-h-[85vh]"
            >
              <img
                src={galleryImages[selected].src}
                alt={galleryImages[selected].alt[lang]}
                className="w-full h-full object-contain rounded-lg"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute bottom-6 text-wild-mono/40 mono text-xs"
            >
              {selected + 1} / {galleryImages.length}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
