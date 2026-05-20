'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { FiArrowLeft } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { tours } from '@/data/tours';
import { useLanguage } from '@/context/LanguageContext';
import TourHero from '@/components/tour/TourHero';
import TourIncludes from '@/components/tour/TourIncludes';
import TourItinerary from '@/components/tour/TourItinerary';
import TourGallery from '@/components/tour/TourGallery';
import StickyCTA from '@/components/tour/StickyCTA';
import Button from '@/components/ui/Button';
import { whatsappUrl } from '@/lib/utils';
import { PHONE } from '@/lib/constants';

export default function TourDetailPage() {
  const params = useParams();
  const { lang, t } = useLanguage();
  const slug = params.slug as string;

  const tour = tours.find(
    (t) => t.slug.es === slug || t.slug.en === slug
  );

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-wild-dark">
        <div className="text-center px-4">
          <h1 className="text-4xl font-display text-white mb-4">
            {t.not_found.title}
          </h1>
          <p className="text-wild-mono/60 mb-6">{t.not_found.desc}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-wild-cyan text-wild-dark px-6 py-3 rounded-full font-semibold hover:bg-wild-cyan-light transition-colors"
          >
            <FiArrowLeft /> {t.not_found.cta}
          </Link>
        </div>
      </div>
    );
  }

  const message = `${t.tours.whatsapp_message} "${tour.title[lang]}"`;

  return (
    <div className="min-h-screen bg-wild-dark">
      <TourHero tour={tour} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-12">
          {tour.description[lang].split('\n\n').map((paragraph, i) => (
            <p key={i} className="text-wild-mono/60 leading-relaxed mb-4 text-base md:text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mb-12">
          <TourIncludes tour={tour} />
        </div>

        <div className="mb-12">
          <TourItinerary tour={tour} />
        </div>

        <div className="mb-12">
          <TourGallery tour={tour} />
        </div>

        <div className="hidden md:flex gap-4 justify-center pt-4">
          <Button
            size="lg"
            variant="whatsapp"
            href={whatsappUrl(PHONE, message)}
          >
            <FaWhatsapp className="text-xl mr-2" />
            {t.cta.whatsapp}
          </Button>
          <Button
            size="lg"
            variant="primary"
            href={whatsappUrl(PHONE, `${t.navbar.reserve}: ${tour.title[lang]}`)}
          >
            {t.navbar.reserve}
          </Button>
        </div>
      </div>

      <StickyCTA tour={tour} />
    </div>
  );
}
