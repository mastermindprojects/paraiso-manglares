'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiClock, FiStar } from 'react-icons/fi';
import { TourData } from '@/i18n/types';
import { useLanguage } from '@/context/LanguageContext';
import { whatsappUrl } from '@/lib/utils';
import { PHONE, EASE_SMOOTH, EASE_SPRING_BOUNCE, DEFAULT_STAGGER } from '@/lib/constants';

interface TourCardProps {
  tour: TourData;
  index: number;
}

export default function TourCard({ tour, index }: TourCardProps) {
  const { lang, t } = useLanguage();
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const slug = lang === 'es' ? tour.slug.es : tour.slug.en;
  const message = `${t.tours.whatsapp_message} "${tour.title[lang]}"`;

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 100, damping: 15 });
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 100, damping: 15 });
  const shadowX = useTransform(x, [0, 1], [-20, 20]);
  const shadowY = useTransform(y, [0, 1], [20, -20]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width);
    y.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, ease: EASE_SMOOTH, delay: index * DEFAULT_STAGGER }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl cursor-pointer"
    >
      <motion.div
        className="relative h-56 overflow-hidden"
        style={{
          boxShadow: isHovered
            ? `${shadowX}px ${shadowY}px 40px rgba(0,0,0,0.15)`
            : '0px 0px 0px rgba(0,0,0,0)',
        }}
      >
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <motion.div
          className="absolute inset-0"
          animate={isHovered ? { scale: 1.12 } : { scale: 1 }}
          transition={EASE_SPRING_BOUNCE}
        >
          <img
            src={tour.image}
            alt={tour.title[lang]}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {tour.urgency && (
          <motion.span
            initial={{ opacity: 0, x: 30, rotate: 10 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full z-20 shadow-lg"
          >
            {t.tours.limited}
          </motion.span>
        )}

        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-dark text-xs font-semibold px-3 py-1.5 rounded-full z-20 shadow-sm">
          {tour.duration[lang]}
        </span>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={isHovered ? { y: 0, opacity: 1 } : { y: 30, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_SMOOTH }}
          className="absolute bottom-3 left-3 right-3 flex gap-2 z-20"
        >
          <Link href={`/tours/${slug}`} className="flex-1">
            <span className="block text-center bg-white text-dark text-sm font-semibold py-2.5 rounded-full hover:bg-ocean hover:text-white transition-colors shadow-md">
              {t.tours.view_details}
            </span>
          </Link>
          <a
            href={whatsappUrl(PHONE, message)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 block text-center bg-[#25D366] text-white text-sm font-semibold py-2.5 rounded-full hover:bg-[#20BD5A] transition-colors shadow-md"
          >
            {t.tours.reserve}
          </a>
        </motion.div>
      </motion.div>

      <div className="p-5">
        <div className="flex items-center gap-2 text-ocean-light text-xs font-medium mb-2">
          <FiClock className="text-ocean" />
          <span>{tour.duration[lang]}</span>
          <span className="text-gray-300">|</span>
          <FiStar className="text-yellow-500" />
          <span className="text-yellow-600 font-semibold">{tour.highlight[lang]}</span>
        </div>

        <h3 className="text-lg font-bold font-heading text-dark mb-2 group-hover:text-ocean transition-colors duration-300">
          {tour.title[lang]}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
          {tour.shortDesc[lang]}
        </p>

        <Link href={`/tours/${slug}`}>
          <span className="text-ocean font-semibold text-sm group/link inline-flex items-center gap-1">
            {t.tours.view_details}
            <motion.span
              className="inline-block"
              animate={isHovered ? { x: 6, opacity: 1 } : { x: 0, opacity: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              →
            </motion.span>
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
