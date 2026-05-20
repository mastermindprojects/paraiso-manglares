'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import SectionTitle from '@/components/ui/SectionTitle';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { EASE_SMOOTH, PARALLAX_OFFSET } from '@/lib/constants';

export default function AboutSisal() {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -PARALLAX_OFFSET * 0.5]), { stiffness: 50, damping: 20 });
  const bgY = useSpring(useTransform(scrollYProgress, [0, 1], [0, PARALLAX_OFFSET * 0.3]), { stiffness: 50, damping: 20 });

  return (
    <section ref={sectionRef} className="relative py-16 md:py-24 bg-wild-dark overflow-hidden">
      <motion.div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1587502537815-0c8b5c9ba39a?w=1920&q=80')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y: bgY,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title={t.about.title} subtitle={t.about.subtitle} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_SMOOTH }}
            className="space-y-5"
          >
            <p className="text-wild-mono/70 leading-relaxed text-lg">{t.about.p1}</p>
            <p className="text-wild-mono/70 leading-relaxed">{t.about.p2}</p>
            <p className="text-wild-mono/70 leading-relaxed">{t.about.p3}</p>
            <p className="text-wild-cyan font-semibold text-xl italic">{t.about.p4}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE_SMOOTH, delay: 0.2 }}
            className="relative"
          >
            <motion.div className="rounded-2xl overflow-hidden shadow-2xl" style={{ y: imgY }}>
              <img
                src="https://images.unsplash.com/photo-1587502537815-0c8b5c9ba39a?w=800&q=80"
                alt="Manglares de Sisal"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-white/10 rounded-2xl" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6, type: 'spring', stiffness: 150 }}
              className="absolute -bottom-4 -left-4 bg-wild-cyan text-wild-dark px-6 py-3 rounded-xl shadow-lg"
            >
              <p className="text-3xl font-bold font-display">
                +<AnimatedCounter from={0} to={60} duration={2} />
              </p>
              <p className="text-xs text-wild-dark/80 mono">
                {lang === 'es' ? 'Especies de aves' : 'Bird species'}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
