'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { TourData } from '@/i18n/types';
import { EASE_SMOOTH } from '@/lib/constants';

interface TourItineraryProps {
  tour: TourData;
}

export default function TourItinerary({ tour }: TourItineraryProps) {
  const { lang, t } = useLanguage();

  return (
    <div>
      <h3 className="text-xl font-bold font-display text-white mb-6">
        {t.tours.itinerary}
      </h3>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-wild-cyan/20" />
        <div className="space-y-6">
          {tour.itinerary[lang].map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: EASE_SMOOTH, delay: i * 0.08 }}
              className="relative pl-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 + 0.2, duration: 0.3 }}
                className="absolute left-2.5 top-1 w-3 h-3 rounded-full bg-wild-cyan border-2 border-wild-dark shadow"
              />
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                <span className="mono text-xs text-wild-cyan font-bold">{step.time}</span>
                <span className="text-wild-mono/70">{step.desc}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
