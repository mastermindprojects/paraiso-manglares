'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/utils';
import { PHONE } from '@/lib/constants';

export default function ContactoPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="pt-0">
      <section className="relative h-[40vh] min-h-[300px] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-wild-dark via-wild-dark/50 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=1920&q=80"
          alt="Contacto"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 w-full">
          <p className="mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-wild-cyan mb-3">
            {lang === 'es' ? 'Contáctanos' : 'Get in touch'}
          </p>
          <h1 className="text-4xl md:text-6xl font-display text-white">
            {t.contact.title}
          </h1>
          <p className="text-lg md:text-xl text-wild-mono/60 mt-2">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-wild-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#25D366]/10 flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="text-[#25D366] text-xl" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-white text-lg mb-1">
                    WhatsApp
                  </h3>
                  <p className="text-wild-mono/50 text-sm mb-3">
                    {lang === 'es'
                      ? 'Respuesta inmediata'
                      : 'Immediate response'}
                  </p>
                  <Button
                    size="sm"
                    variant="whatsapp"
                    href={whatsappUrl(PHONE, t.contact.whatsapp_cta)}
                  >
                    {t.contact.whatsapp_cta}
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-wild-cyan/10 flex items-center justify-center flex-shrink-0">
                  <FaEnvelope className="text-wild-cyan text-xl" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-white text-lg mb-1">
                    {t.contact.email}
                  </h3>
                  <a
                    href="mailto:info@paraisomanglaressisal.com"
                    className="text-wild-cyan hover:underline text-sm"
                  >
                    info@paraisomanglaressisal.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-wild-dark-3 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-wild-cyan text-xl" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-white text-lg mb-1">
                    {t.contact.location}
                  </h3>
                  <p className="text-wild-mono/50 text-sm">
                    {t.contact.location_text}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-wild-dark-3 flex items-center justify-center flex-shrink-0">
                  <FaClock className="text-wild-cyan text-xl" />
                </div>
                <div>
                  <h3 className="font-bold font-display text-white text-lg mb-1">
                    {t.contact.schedule}
                  </h3>
                  <p className="text-wild-mono/50 text-sm">
                    {t.contact.schedule_text}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-xl h-[400px] ring-1 ring-white/5"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d238080.4046720706!2d-90.00892758945077!3d21.182131419769746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85f49b8a0c3e1f77%3A0x8e3e4f0b1c0f0b0!2sSisal%2C%20Yuc.!5e0!3m2!1ses!2smx!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sisal, Yucatán"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
