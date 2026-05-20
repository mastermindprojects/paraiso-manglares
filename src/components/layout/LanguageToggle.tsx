'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

function MexicoFlag() {
  return (
    <svg viewBox="0 0 21 15" className="w-5 h-3.5 inline-block mr-1">
      <rect width="7" height="15" fill="#006341" />
      <rect x="7" width="7" height="15" fill="#fff" />
      <circle cx="10.5" cy="7.5" r="2" fill="#8B4513" />
      <rect x="14" width="7" height="15" fill="#C8102E" />
    </svg>
  );
}

function USCanadaFlag() {
  return (
    <svg viewBox="0 0 42 15" className="w-5 h-3.5 inline-block mr-1">
      <clipPath id="halfClip">
        <rect x="0" width="21" height="15" />
      </clipPath>
      <clipPath id="rightClip">
        <rect x="21" width="21" height="15" />
      </clipPath>

      {/* USA left half */}
      <g clipPath="url(#halfClip)">
        <rect width="21" height="15" fill="#fff" />
        <rect y="0" width="21" height="1.15" fill="#B22234" />
        <rect y="2.3" width="21" height="1.15" fill="#B22234" />
        <rect y="4.6" width="21" height="1.15" fill="#B22234" />
        <rect y="6.9" width="21" height="1.15" fill="#B22234" />
        <rect y="9.2" width="21" height="1.15" fill="#B22234" />
        <rect y="11.5" width="21" height="1.15" fill="#B22234" />
        <rect y="13.8" width="21" height="1.15" fill="#B22234" />
        <rect width="9" height="8" fill="#3C3B6E" />
      </g>

      {/* Canada right half */}
      <g clipPath="url(#rightClip)">
        <rect x="21" width="21" height="15" fill="#fff" />
        <rect x="21" width="6" height="15" fill="#FF0000" />
        <rect x="36" width="6" height="15" fill="#FF0000" />
        <polygon points="29,3 30,5 32,4.5 31,6.5 33,6 32,8 29,8 28,6 30,6.5 29,4.5 31,5" fill="#FF0000" />
      </g>
    </svg>
  );
}

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center border border-wild-cyan/50 rounded-full overflow-hidden">
      <button
        onClick={() => setLang('es')}
        className={`flex items-center px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
          lang === 'es'
            ? 'bg-wild-cyan text-wild-dark'
            : 'text-wild-cyan/70 hover:bg-wild-cyan/10'
        }`}
      >
        <MexicoFlag />
        <span className={lang === 'es' ? 'font-semibold' : ''}>ES</span>
      </button>
      <button
        onClick={() => setLang('en')}
        className={`flex items-center px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
          lang === 'en'
            ? 'bg-wild-cyan text-wild-dark'
            : 'text-wild-cyan/70 hover:bg-wild-cyan/10'
        }`}
      >
        <USCanadaFlag />
        <span className={lang === 'en' ? 'font-semibold' : ''}>EN</span>
      </button>
    </div>
  );
}
