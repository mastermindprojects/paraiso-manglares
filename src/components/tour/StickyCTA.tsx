'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import { TourData } from '@/i18n/types';
import { whatsappUrl } from '@/lib/utils';
import { PHONE } from '@/lib/constants';

interface StickyCTAProps {
  tour: TourData;
}

export default function StickyCTA({ tour }: StickyCTAProps) {
  const { lang, t } = useLanguage();
  const message = `${t.tours.whatsapp_message} "${tour.title[lang]}"`;

  return (
    <motion.div
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-0 left-0 w-full bg-wild-dark border-t border-white/10 shadow-2xl z-40 md:hidden backdrop-blur-lg"
    >
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex-1 min-w-0 mr-3">
          <p className="text-sm font-semibold text-white truncate">
            {tour.title[lang]}
          </p>
          <p className="text-xs text-wild-mono/50">{tour.duration[lang]}</p>
        </div>
        <a
          href={whatsappUrl(PHONE, message)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-[#20BD5A] transition-colors shadow-lg whitespace-nowrap"
        >
          <FaWhatsapp className="text-lg" />
          {t.sticky_cta.reserve}
        </a>
      </div>
    </motion.div>
  );
}
