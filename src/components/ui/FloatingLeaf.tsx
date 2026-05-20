'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FloatingLeafProps {
  count?: number;
  className?: string;
}

const leafIcons = ['🍃', '🌿', '🌊', '🦩', '🐊'];

export default function FloatingLeaf({ count = 8, className = '' }: FloatingLeafProps) {
  const leaves = Array.from({ length: count }, (_, i) => ({
    id: i,
    icon: leafIcons[i % leafIcons.length],
    x: Math.random() * 100,
    delay: Math.random() * 10,
    duration: 15 + Math.random() * 20,
    size: 16 + Math.random() * 20,
    startY: Math.random() * 100,
  }));

  return (
    <div className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${className}`} aria-hidden="true">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute text-wild-cyan/10"
          style={{ left: `${leaf.x}%`, top: `${leaf.startY}%` }}
          animate={{
            y: [0, -200, 400],
            x: [0, 30, -30, 20, 0],
            rotate: [0, 45, -30, 60, 0],
            opacity: [0, 0.15, 0.1, 0.05, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: 'linear',
          }}
        >
          <span style={{ fontSize: leaf.size }}>{leaf.icon}</span>
        </motion.div>
      ))}
    </div>
  );
}
