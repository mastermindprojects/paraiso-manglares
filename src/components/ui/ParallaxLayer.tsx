'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { PARALLAX_OFFSET } from '@/lib/constants';

interface ParallaxLayerProps {
  children: React.ReactNode;
  offset?: number;
  speed?: number;
  className?: string;
  as?: 'div' | 'section';
}

export default function ParallaxLayer({
  children,
  offset = PARALLAX_OFFSET,
  speed = 0.5,
  className = '',
  as = 'div',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset * speed, -offset * speed]);
  const y = useSpring(rawY, { stiffness: 50, damping: 20 });

  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);
  const scale = useSpring(rawScale, { stiffness: 50, damping: 20 });

  const Component = motion[as];

  return (
    <Component ref={ref} style={{ y, scale }} className={className}>
      {children}
    </Component>
  );
}
