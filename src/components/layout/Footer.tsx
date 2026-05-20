'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook, FaTripadvisor } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import { whatsappUrl } from '@/lib/utils';
import { PHONE } from '@/lib/constants';

export default function Footer() {
  const { lang, t } = useLanguage();

  const links = [
    { href: '/', label: t.navbar.home },
    { href: '/#tours', label: t.navbar.tours },
    { href: '/sobre-sisal', label: t.navbar.about },
    { href: '/contacto', label: t.navbar.contacto },
  ];

  return (
    <footer className="relative bg-wild-dark-2 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-wild-cyan/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-xl font-display text-white mb-4">{t.footer.brand}</h3>
            <p className="text-wild-mono/50 text-sm leading-relaxed mb-6">
              {t.footer.desc}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={whatsappUrl(PHONE, t.footer.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-[#25D366]/10 flex items-center justify-center hover:bg-[#25D366]/20 transition-colors"
              >
                <FaWhatsapp className="text-[#25D366] text-sm" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <FaInstagram className="text-white/60 text-sm" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <FaFacebook className="text-white/60 text-sm" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <FaTripadvisor className="text-white/60 text-sm" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="mono text-xs uppercase tracking-[0.1em] text-wild-cyan mb-5">{t.footer.links}</h4>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-wild-mono/60 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mono text-xs uppercase tracking-[0.1em] text-wild-cyan mb-5">{t.footer.contact}</h4>
            <ul className="space-y-3 text-wild-mono/60 text-sm">
              <li>
                <a
                  href={whatsappUrl(PHONE, t.footer.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +52 999 999 9999
                </a>
              </li>
              <li>hola@paraisomanglaressisal.com</li>
              <li>Sisal, Yucatán, México</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="mono text-[10px] text-wild-mono/30 tracking-wider">
            © {new Date().getFullYear()} Paraíso Manglares Sisal Tours.
          </p>
          <div className="flex items-center gap-4">
            <div className="w-20 h-[2px] bg-wild-red/30 rounded-full blur-sm" />
            <div className="w-32 h-[2px] bg-wild-blue/30 rounded-full blur-sm" />
          </div>
        </div>
      </div>
    </footer>
  );
}
