'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface WaveDividerProps {
  direction?: 'up' | 'down';
  color?: string;
  flipped?: boolean;
}

export default function WaveDivider({ direction = 'up', color = '#F8F6F0', flipped }: WaveDividerProps) {
  const rotate = flipped ? 'rotateY(180deg)' : undefined;

  return (
    <div className="relative w-full h-20 md:h-28 overflow-hidden -mb-1">
      <motion.svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`absolute w-full h-full ${direction === 'down' ? 'bottom-0' : 'top-0 rotate-180'}`}
        style={{ transform: rotate }}
        initial={{ opacity: 0, scaleY: 0 }}
        whileInView={{ opacity: 1, scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          fill={color}
          d="M0,32L48,37.3C96,43,192,53,288,58.7C384,64,480,64,576,58.7C672,53,768,43,864,48C960,53,1056,75,1152,80C1248,85,1344,75,1392,69.3L1440,64L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
        />
      </motion.svg>
    </div>
  );
}
