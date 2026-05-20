import { MetadataRoute } from 'next';
import { tours } from '@/data/tours';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://paraisomanglaressisal.com';

  const tourEntries = tours.flatMap((tour) => [
    {
      url: `${baseUrl}/tours/${tour.slug.es}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tours/${tour.slug.en}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
  ]);

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/sobre-sisal`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...tourEntries,
  ];
}
