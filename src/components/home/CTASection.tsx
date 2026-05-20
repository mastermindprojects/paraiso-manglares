'use client';

import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/utils';
import { PHONE, EASE_SMOOTH, EASE_SPRING, PARALLAX_OFFSET } from '@/lib/constants';

export default function CTASection() {
  const { t } = useLanguage();
  const { scrollYProgress } = useScroll();
  const bgY = useSpring(
    useTransform(scrollYProgress, [0.6, 0.9], [0, PARALLAX_OFFSET]),
    { stiffness: 50, damping: 20 }
  );
  const bgScale = useSpring(
    useTransform(scrollYProgress, [0.6, 0.9], [1, 1.12]),
    { stiffness: 50, damping: 20 }
  );

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-wild-dark">
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1920&q=80')",
          y: bgY,
          scale: bgScale,
        }}
      />
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-wild-dark/95 via-wild-dark/80 to-wild-dark/90"
        animate={{
          background: [
            'linear-gradient(to right, rgba(13,17,22,0.95), rgba(0,192,240,0.15), rgba(13,17,22,0.9))',
            'linear-gradient(to right, rgba(13,17,22,0.9), rgba(0,192,240,0.08), rgba(13,17,22,0.95))',
            'linear-gradient(to right, rgba(13,17,22,0.95), rgba(0,192,240,0.15), rgba(13,17,22,0.9))',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE_SMOOTH }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-display text-white mb-4">
          {t.cta.title}
        </h2>
        <p className="text-lg md:text-xl text-wild-mono/60 mb-8">
          {t.cta.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} transition={EASE_SPRING}>
            <Button size="lg" variant="whatsapp" href={whatsappUrl(PHONE, t.cta.whatsapp)}>
              <FaWhatsapp className="text-xl mr-2" />
              {t.cta.whatsapp}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} transition={EASE_SPRING}>
            <Button size="lg" variant="secondary" href={whatsappUrl(PHONE, t.cta.reserve)}>
              {t.cta.reserve}
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
