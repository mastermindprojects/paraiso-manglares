'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { testimonials } from '@/data/testimonials';
import SectionTitle from '@/components/ui/SectionTitle';
import { ContainerScroll, CardsContainer, CardTransformed, ReviewStars } from '@/components/ui/ContainerScroll';

export default function Testimonials() {
  const { lang, t } = useLanguage();

  return (
    <section className="relative bg-wild-dark-3 overflow-hidden pt-16 md:pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionTitle title={t.testimonials.title} subtitle={t.testimonials.subtitle} />
      </div>

      <ContainerScroll className="min-h-[150vh]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <CardsContainer>
            {testimonials.map((item, i) => (
              <CardTransformed
                key={i}
                index={i}
                arrayLength={testimonials.length}
                variant="dark"
              >
                <div className="flex items-center gap-1">
                  <ReviewStars rating={item.rating} index={i} />
                </div>

                <p className="text-wild-mono/80 text-sm md:text-base leading-relaxed italic text-center max-w-xl">
                  &ldquo;{item.text[lang]}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.flag}</span>
                  <div>
                    <p className="font-semibold text-sm text-white">{item.name}</p>
                    <p className="text-xs text-wild-mono/50 mono">{item.country}</p>
                  </div>
                </div>
              </CardTransformed>
            ))}
          </CardsContainer>
        </div>
      </ContainerScroll>
    </section>
  );
}
