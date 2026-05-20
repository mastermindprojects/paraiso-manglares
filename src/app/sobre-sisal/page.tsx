'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/utils';
import { PHONE } from '@/lib/constants';

export default function AboutSisalPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="pt-0">
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-wild-dark via-wild-dark/50 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1587502537815-0c8b5c9ba39a?w=1920&q=80"
          alt="Sisal"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <p className="mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-wild-cyan mb-3">
            {lang === 'es' ? 'Descubre' : 'Discover'}
          </p>
          <h1 className="text-4xl md:text-6xl font-display text-white">
            {t.about.title}
          </h1>
          <p className="text-lg md:text-xl text-wild-mono/60 mt-2">{t.about.subtitle}</p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-wild-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-base md:text-lg text-wild-mono/60 leading-relaxed"
          >
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
            <div className="bg-wild-dark-3 rounded-2xl p-8 border border-white/5">
              <p className="text-wild-cyan font-semibold text-xl italic">
                {t.about.p4}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-wild-dark-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center p-6"
            >
              <div className="text-4xl mb-3">🌿</div>
              <h3 className="text-xl font-bold font-display text-white mb-2">
                {lang === 'es' ? 'Manglares Vírgenes' : 'Virgin Mangroves'}
              </h3>
              <p className="text-wild-mono/50 text-sm">
                {lang === 'es'
                  ? 'Uno de los ecosistemas mejor conservados de la península.'
                  : 'One of the best preserved ecosystems on the peninsula.'}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center p-6"
            >
              <div className="text-4xl mb-3">🦩</div>
              <h3 className="text-xl font-bold font-display text-white mb-2">
                {lang === 'es' ? 'Flamingos Rosas' : 'Pink Flamingos'}
              </h3>
              <p className="text-wild-mono/50 text-sm">
                {lang === 'es'
                  ? 'Hogar temporal de cientos de flamingos del Caribe.'
                  : 'Temporary home to hundreds of Caribbean flamingos.'}
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-6"
            >
              <div className="text-4xl mb-3">🌅</div>
              <h3 className="text-xl font-bold font-display text-white mb-2">
                {lang === 'es' ? 'Atardeceres Únicos' : 'Unique Sunsets'}
              </h3>
              <p className="text-wild-mono/50 text-sm">
                {lang === 'es'
                  ? 'Atardeceres que pintan el cielo de colores irrepetibles.'
                  : 'Sunsets that paint the sky with unrepeatable colors.'}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-wild-dark text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-display text-white mb-6">
            {t.cta.title}
          </h2>
          <Button
            size="lg"
            variant="whatsapp"
            href={whatsappUrl(PHONE, t.about.cta)}
          >
            <FaWhatsapp className="text-xl mr-2" />
            {t.cta.whatsapp}
          </Button>
        </div>
      </section>
    </div>
  );
}
