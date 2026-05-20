'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from './LanguageToggle';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/utils';
import { PHONE } from '@/lib/constants';

export default function Navbar() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const lastY = React.useRef(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (current) => {
    const prev = lastY.current;
    if (current > 100) {
      setIsScrolled(true);
      setIsHidden(current > prev && current > 200);
    } else {
      setIsScrolled(false);
      setIsHidden(false);
    }
    lastY.current = current;
  });

  const links = [
    { href: '/', label: t.navbar.home },
    { href: '/#tours', label: t.navbar.tours },
    { href: '/sobre-sisal', label: t.navbar.about },
    { href: '/contacto', label: t.navbar.contacto },
  ];

  return (
    <motion.nav
      initial={false}
      animate={{ y: isHidden ? -120 : 0 }}
      transition={{ duration: 0.4, ease: [0.25, 0, 0, 1] }}
      className="fixed top-0 left-0 w-full z-40"
    >
      <div
        className={`relative transition-all duration-500 ${
          isScrolled
            ? 'bg-wild-dark/95 backdrop-blur-lg shadow-lg'
            : ''
        }`}
      >
        {isScrolled && (
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-wild-dark/80 to-transparent" />
          </div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group z-10">
            <motion.span
              whileHover={{ scale: 1.02 }}
              className="text-lg md:text-xl font-bold font-heading text-white tracking-tight"
            >
              {t.navbar.logo}
            </motion.span>
          </Link>

          <div className="hidden md:flex items-center gap-10 z-10">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative mono text-xs uppercase tracking-[0.05em] text-white/70 hover:text-white transition-colors duration-300 py-1 group"
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-[2px] bg-wild-cyan rounded-full"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3, ease: [0.25, 0, 0, 1] }}
                  style={{ transformOrigin: 'left', width: '0.6875rem' }}
                />
              </Link>
            ))}
            <LanguageToggle />
            <motion.div
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              <Button size="sm" href={whatsappUrl(PHONE, t.navbar.reserve)}>
                {t.navbar.reserve}
              </Button>
            </motion.div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors z-10"
            aria-label="Menu"
          >
            {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-wild-dark/98 backdrop-blur-lg border-t border-white/5"
          >
            <div className="flex flex-col p-4 gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="mono text-xs uppercase tracking-[0.05em] text-white/80 py-3 px-3 hover:text-wild-cyan rounded-xl transition-all"
                >
                  {link.label}
                </Link>
              ))}
              <div className="px-3 py-3">
                <LanguageToggle />
              </div>
              <div className="px-3 pt-1">
                <Button size="md" href={whatsappUrl(PHONE, t.navbar.reserve)}>
                  {t.navbar.reserve}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
