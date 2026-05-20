export interface GalleryImage {
  src: string;
  alt: { es: string; en: string };
  width: number;
  height: number;
}

const img = (id: string) => `https://images.unsplash.com/${id}?w=800&q=80`;

export const galleryImages: GalleryImage[] = [
  {
    src: img('photo-1587502537815-0c8b5c9ba39a'),
    alt: { es: 'Túneles de manglar en Sisal', en: 'Mangrove tunnels in Sisal' },
    width: 800,
    height: 600,
  },
  {
    src: img('photo-1500382017468-9049fed747ef'),
    alt: { es: 'Flamingos rosas en la costa de Sisal', en: 'Pink flamingos on the Sisal coast' },
    width: 800,
    height: 1000,
  },
  {
    src: img('photo-1507525428034-b723cf961d3e'),
    alt: { es: 'Atardecer en los manglares', en: 'Sunset in the mangroves' },
    width: 800,
    height: 600,
  },
  {
    src: img('photo-1470071459604-3b5ec3a7fe05'),
    alt: { es: 'Kayak entre manglares', en: 'Kayaking through mangroves' },
    width: 800,
    height: 600,
  },
  {
    src: img('photo-1516426122078-c23e76319801'),
    alt: { es: 'Avistamiento de cocodrilo', en: 'Crocodile sighting' },
    width: 800,
    height: 800,
  },
  {
    src: img('photo-1504674900247-0877df9cc836'),
    alt: { es: 'Picnic en la bocana de Sisal', en: 'Picnic at Sisal inlet' },
    width: 800,
    height: 600,
  },
  {
    src: img('photo-1507525428034-b723cf961d3e'),
    alt: { es: 'Playa VIP en Sisal', en: 'VIP beach in Sisal' },
    width: 800,
    height: 600,
  },
  {
    src: img('photo-1470071459604-3b5ec3a7fe05'),
    alt: { es: 'Aves en los humedales de Sisal', en: 'Birds in the Sisal wetlands' },
    width: 800,
    height: 500,
  },
  {
    src: img('photo-1519681393784-d120267933ba'),
    alt: { es: 'Cielo estrellado sobre Sisal', en: 'Starry sky over Sisal' },
    width: 800,
    height: 500,
  },
];
