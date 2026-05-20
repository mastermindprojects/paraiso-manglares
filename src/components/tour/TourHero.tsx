'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiStar } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import { TourData } from '@/i18n/types';

interface TourHeroProps {
  tour: TourData;
}

export default function TourHero({ tour }: TourHeroProps) {
  const { lang } = useLanguage();

  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-end overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-t from-wild-dark via-wild-dark/50 to-transparent z-10"
      />
      <img
        src={tour.image}
        alt={tour.title[lang]}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
        <div className="flex items-center gap-3 text-wild-mono/70 text-sm mb-3 flex-wrap">
          <span className="mono text-[10px] uppercase tracking-wider flex items-center gap-1">
            <FiClock className="text-wild-cyan" /> {tour.duration[lang]}
          </span>
          <span className="text-white/20">/</span>
          <span className="mono text-[10px] uppercase tracking-wider flex items-center gap-1">
            <FiStar className="text-yellow-500" /> {tour.highlight[lang]}
          </span>
          {tour.urgency && (
            <>
              <span className="text-white/20">/</span>
              <span className="mono text-[10px] uppercase tracking-wider text-wild-red">
                {lang === 'es' ? 'Cupos limitados' : 'Limited spots'}
              </span>
            </>
          )}
        </div>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-display text-white leading-tight">
          {tour.title[lang]}
        </h1>
        <p className="text-base md:text-lg text-wild-mono/50 mt-2">
          {tour.subtitle[lang]}
        </p>
      </div>
    </section>
  );
}
