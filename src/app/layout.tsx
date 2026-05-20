import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/layout/WhatsAppFloat';
import Preloader from '@/components/ui/Preloader';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://paraisomanglaressisal.com'),
  title: 'Paraíso Manglares Sisal Tours | Tours en Yucatán',
  description:
    'Tours en manglares, flamingos, mar y aventura en Sisal, Yucatán. Experiencias únicas con guías locales certificados. Cocodrilos, kayak, snorkel, picnic en isla privada.',
  keywords:
    'Sisal, Yucatán, manglares, flamingos, tours, ecoturismo, kayak, cocodrilos, snorkel, Uxmal, cenotes',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'es_MX',
    siteName: 'Paraíso Manglares Sisal Tours',
    title: 'Paraíso Manglares Sisal Tours — Vive experiencias únicas en Sisal',
    description:
      'Tours en manglares, flamingos, mar y aventura con guías locales certificados.',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Paraíso Manglares Sisal Tours',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paraíso Manglares Sisal Tours',
    description:
      'Tours en manglares, flamingos, mar y aventura en Sisal, Yucatán.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="font-body antialiased bg-wild-dark text-wild-white">
        <div className="noise-overlay" />
        <LanguageProvider>
          <Preloader />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppFloat />
        </LanguageProvider>
      </body>
    </html>
  );
}
