'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import { tours, categories } from '@/data/tours';
import SectionTitle from '@/components/ui/SectionTitle';
import { EASE_SMOOTH, DEFAULT_STAGGER } from '@/lib/constants';

const categoryLabels: Record<string, { es: string; en: string }> = {
  manglares: { es: 'Manglares', en: 'Mangroves' },
  premium: { es: 'Premium', en: 'Premium' },
  maritimos: { es: 'Marítimos', en: 'Maritime' },
  excursion: { es: 'Excursión', en: 'Day Trip' },
  extrema: { es: 'Extrema', en: 'Extreme' },
};

export default function ToursSection() {
  const { lang, t } = useLanguage();
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const allTours = categories.flatMap((cat) =>
    tours.filter((t) => t.category === cat)
  );

  return (
    <section id="tours" className="relative py-16 md:py-28 bg-wild-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title={t.tours.title}
          subtitle={t.tours.subtitle}
        />

        <div className="space-y-0">
          {allTours.map((tour, i) => {
            const slug = lang === 'es' ? tour.slug.es : tour.slug.en;

            return (
              <motion.div
                key={tour.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.6,
                  ease: EASE_SMOOTH,
                  delay: i * DEFAULT_STAGGER,
                }}
                onMouseEnter={() => setHoveredId(tour.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative border-b border-white/5 last:border-b-0"
              >
                <Link
                  href={`/tours/${slug}`}
                  className="relative flex items-center py-6 md:py-8 lg:py-10"
                >
                  <div className="flex-1 min-w-0 relative z-10">
                    <p className="mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-wild-cyan mb-2 md:mb-3">
                      {lang === 'es'
                        ? categoryLabels[tour.category as keyof typeof categoryLabels]?.es
                        : categoryLabels[tour.category as keyof typeof categoryLabels]?.en}
                    </p>

                    <h3 className="font-display text-2xl md:text-5xl lg:text-7xl text-white leading-[1.05] tracking-tight transition-colors duration-300 group-hover:text-wild-cyan">
                      {tour.title[lang]}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-3 md:mt-4">
                      <span className="mono text-[11px] md:text-xs text-wild-mono/70 uppercase tracking-wider">
                        {tour.duration[lang]}
                      </span>
                      <span className="text-wild-mono/30 text-xs">/</span>
                      <span className="mono text-[11px] md:text-xs text-wild-mono/70 uppercase tracking-wider">
                        {tour.highlight[lang]}
                      </span>
                      {tour.urgency && (
                        <>
                          <span className="text-wild-mono/30 text-xs">/</span>
                          <span className="mono text-[11px] md:text-xs text-wild-red uppercase tracking-wider">
                            {t.tours.limited}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-6 pl-8 relative z-10">
                    <motion.div
                      animate={{
                        x: hoveredId === tour.id ? 4 : 0,
                        opacity: hoveredId === tour.id ? 1 : 0.4,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <FiArrowUpRight className="text-wild-cyan text-2xl md:text-3xl" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 40 }}
                    animate={
                      hoveredId === tour.id
                        ? { opacity: 1, scale: 1, x: 0 }
                        : { opacity: 0, scale: 0.9, x: 40 }
                    }
                    transition={{ duration: 0.4, ease: EASE_SMOOTH }}
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-48 md:w-72 lg:w-96 aspect-[3/2] rounded-xl overflow-hidden shadow-2xl pointer-events-none z-0"
                    style={{ transformOrigin: 'right center' }}
                  >
                    <div className="absolute inset-0 bg-wild-dark/60 md:bg-transparent z-10" />
                    <motion.img
                      src={tour.image}
                      alt={tour.title[lang]}
                      className="w-full h-full object-cover"
                      animate={
                        hoveredId === tour.id ? { scale: 1.08 } : { scale: 1 }
                      }
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 ring-1 ring-white/10 rounded-xl" />
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
