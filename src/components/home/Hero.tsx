'use client';

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/utils';
import { PHONE, EASE_OUT, EASE_SPRING, PARALLAX_OFFSET } from '@/lib/constants';

export default function Hero() {
  const { t } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, PARALLAX_OFFSET]),
    { stiffness: 50, damping: 20 }
  );
  const overlayY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -PARALLAX_OFFSET * 0.3]),
    { stiffness: 50, damping: 20 }
  );
  const contentY = useSpring(
    useTransform(scrollYProgress, [0, 0.3], [0, PARALLAX_OFFSET * 0.15]),
    { stiffness: 50, damping: 20 }
  );

  useEffect(() => { setMounted(true); }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-wild-dark clip-wild-right"
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-wild-dark/60 via-wild-dark/30 to-wild-dark/90 z-10"
        style={{ y: overlayY }}
      />

      <motion.div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1587502537815-0c8b5c9ba39a?w=1920&q=80')",
          y: bgY,
          scale: useSpring(
            useTransform(scrollYProgress, [0, 1], [1, 1.12]),
            { stiffness: 50, damping: 20 }
          ),
        }}
      />

      <motion.div
        className="relative z-20 max-w-5xl mx-auto px-4 text-center"
        style={{ y: contentY }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={mounted ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.1, duration: 1, ease: EASE_OUT }}
          className="mb-6"
        >
          <span className="text-5xl md:text-7xl inline-block">🌿</span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold font-display text-white leading-[0.95] mb-6 overflow-hidden">
          {mounted
            ? t.hero.title.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
                  <motion.span
                    initial={{ opacity: 0, y: '120%' }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.5 + i * 0.12,
                      duration: 0.8,
                      ease: EASE_OUT,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))
            : t.hero.title.join(' ')}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.6, duration: 0.8, ease: EASE_OUT }}
          className="text-base md:text-xl text-wild-cyan max-w-3xl mx-auto mb-10 font-light tracking-wide"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={mounted ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2.2, duration: 0.6, ease: EASE_OUT }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} transition={EASE_SPRING}>
            <Button size="lg" href={whatsappUrl(PHONE, t.hero.cta_primary)}>
              {t.hero.cta_primary}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} transition={EASE_SPRING}>
            <Button size="lg" variant="secondary" href="/#tours">
              {t.hero.cta_secondary}
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={mounted ? { opacity: 1 } : {}}
          transition={{ delay: 3, duration: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 border-2 border-white/20 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1 h-2.5 bg-white/50 rounded-full mt-2"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
