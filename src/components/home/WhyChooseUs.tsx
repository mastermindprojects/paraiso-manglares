'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiCompass, FiShield, FiHeart, FiCamera, FiAward } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle';
import { EASE_SMOOTH, DEFAULT_STAGGER } from '@/lib/constants';

const items = [
  { key: 'guides', icon: FiAward },
  { key: 'authentic', icon: FiCompass },
  { key: 'groups', icon: FiUsers },
  { key: 'safety', icon: FiShield },
  { key: 'customization', icon: FiHeart },
  { key: 'flamingos', icon: FiCamera },
];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  return (
    <section className="relative py-16 md:py-24 bg-wild-dark-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title={t.why_us.title} subtitle={t.why_us.subtitle} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: DEFAULT_STAGGER } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {items.map(({ key, icon: Icon }) => {
            const item = t.why_us.items[key as keyof typeof t.why_us.items];
            return (
              <motion.div
                key={key}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: EASE_SMOOTH } },
                }}
                className="group p-6 md:p-8 rounded-2xl bg-wild-dark border border-white/5 hover:border-wild-cyan/20 transition-all duration-500"
              >
                <motion.div
                  className="w-12 h-12 rounded-xl bg-wild-cyan/10 flex items-center justify-center mb-5 group-hover:bg-wild-cyan/20 transition-colors duration-300"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="text-xl text-wild-cyan" />
                </motion.div>
                <h3 className="text-lg font-bold font-heading text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-wild-mono/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
