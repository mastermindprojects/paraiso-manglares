export interface Translation {
  navbar: {
    logo: string;
    home: string;
    tours: string;
    about: string;
    contacto: string;
    reserve: string;
  };
  hero: {
    title: string[];
    subtitle: string;
    cta_primary: string;
    cta_secondary: string;
  };
  tours: {
    title: string;
    subtitle: string;
    categories: {
      manglares: string;
      premium: string;
      maritimos: string;
      excursion: string;
      extrema: string;
    };
    view_details: string;
    reserve: string;
    duration: string;
    highlight: string;
    limited: string;
    includes: string;
    notIncludes: string;
    itinerary: string;
    whatsapp_message: string;
  };
  why_us: {
    title: string;
    subtitle: string;
    items: {
      guides: { title: string; desc: string };
      authentic: { title: string; desc: string };
      groups: { title: string; desc: string };
      safety: { title: string; desc: string };
      customization: { title: string; desc: string };
      flamingos: { title: string; desc: string };
    };
  };
  about: {
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    cta: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  cta: {
    title: string;
    subtitle: string;
    whatsapp: string;
    reserve: string;
  };
  faq: {
    title: string;
    subtitle: string;
  };
  footer: {
    brand: string;
    desc: string;
    contact: string;
    links: string;
    social: string;
    policies: string;
    privacy: string;
    terms: string;
    refunds: string;
    rights: string;
    whatsapp: string;
    email: string;
  };
  contact: {
    title: string;
    subtitle: string;
    whatsapp_cta: string;
    email: string;
    location: string;
    location_text: string;
    schedule: string;
    schedule_text: string;
  };
  not_found: {
    title: string;
    desc: string;
    cta: string;
  };
  sticky_cta: {
    reserve: string;
  };
}

export interface TourData {
  id: number;
  slug: { es: string; en: string };
  title: { es: string; en: string };
  subtitle: { es: string; en: string };
  description: { es: string; en: string };
  shortDesc: { es: string; en: string };
  duration: { es: string; en: string };
  category: 'manglares' | 'premium' | 'maritimos' | 'excursion' | 'extrema';
  includes: { es: string[]; en: string[] };
  notIncludes: { es: string[]; en: string[] };
  itinerary: { es: { time: string; desc: string }[]; en: { time: string; desc: string }[] };
  highlight: { es: string; en: string };
  urgency: boolean;
  image: string;
  gallery: string[];
}

export interface Testimonial {
  name: string;
  country: string;
  flag: string;
  text: { es: string; en: string };
  rating: number;
}

export interface FAQItem {
  q: { es: string; en: string };
  a: { es: string; en: string };
}
