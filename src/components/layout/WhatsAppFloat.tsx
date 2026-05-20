'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappUrl } from '@/lib/utils';
import { useLanguage } from '@/context/LanguageContext';
import { PHONE } from '@/lib/constants';

export default function WhatsAppFloat() {
  const { t } = useLanguage();

  return (
    <motion.a
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, duration: 0.4, ease: 'easeOut' }}
      href={whatsappUrl(PHONE, t.tours.whatsapp_message)}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl hover:bg-[#20BD5A] transition-colors shadow-black/30"
      aria-label="Contactar por WhatsApp"
    >
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ delay: 3, duration: 0.5, repeat: Infinity, repeatDelay: 5 }}
      >
        <FaWhatsapp className="text-2xl" />
      </motion.div>
      <span className="hidden sm:inline font-semibold text-sm">
        {t.footer.whatsapp}
      </span>
    </motion.a>
  );
}
