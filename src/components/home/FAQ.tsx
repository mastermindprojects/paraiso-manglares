'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import { faqItems } from '@/data/faq';
import SectionTitle from '@/components/ui/SectionTitle';
import { EASE_SMOOTH } from '@/lib/constants';

export default function FAQ() {
  const { lang, t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-16 md:py-24 bg-wild-dark-3">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t.faq.title} subtitle={t.faq.subtitle} />

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04, ease: EASE_SMOOTH }}
              className="bg-wild-dark rounded-xl overflow-hidden border border-white/5 hover:border-white/10 transition-colors duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors gap-4"
              >
                <span className="flex items-center gap-3">
                  <FiHelpCircle className="text-wild-cyan/30 flex-shrink-0" size={18} />
                  <span className="font-medium text-white/90">{item.q[lang]}</span>
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FiChevronDown className="text-wild-cyan flex-shrink-0" size={20} />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE_SMOOTH }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-wild-mono/60 leading-relaxed text-sm border-t border-white/5 pt-4 ml-10">
                      {item.a[lang]}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
