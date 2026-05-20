'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import { TourData } from '@/i18n/types';
import { EASE_SMOOTH } from '@/lib/constants';

interface TourIncludesProps {
  tour: TourData;
}

export default function TourIncludes({ tour }: TourIncludesProps) {
  const { lang, t } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE_SMOOTH }}
      >
        <h3 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
          <FiCheck className="text-green-500" />
          {t.tours.includes}
        </h3>
        <ul className="space-y-2">
          {tour.includes[lang].map((item, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              className="flex items-start gap-2 text-wild-mono/60 text-sm"
            >
              <FiCheck className="text-green-500 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
      {tour.notIncludes[lang].length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_SMOOTH, delay: 0.1 }}
        >
          <h3 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
            <FiX className="text-wild-red" />
            {t.tours.notIncludes}
          </h3>
          <ul className="space-y-2">
            {tour.notIncludes[lang].map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-wild-mono/60 text-sm">
                <FiX className="text-wild-red mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
