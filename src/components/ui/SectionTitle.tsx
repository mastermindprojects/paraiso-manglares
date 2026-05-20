'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { EASE_SMOOTH } from '@/lib/constants';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionTitle({ title, subtitle, light }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE_SMOOTH }}
      className="text-center mb-12 md:mb-16"
    >
      <p className="mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-wild-cyan mb-4">
        {light ? '—' : '—'}
      </p>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-base md:text-lg max-w-2xl mx-auto text-wild-mono/60"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6, ease: EASE_SMOOTH }}
        className="w-16 h-[2px] bg-wild-cyan mx-auto mt-6"
        style={{ transformOrigin: 'center' }}
      />
    </motion.div>
  );
}
