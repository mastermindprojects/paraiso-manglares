import Hero from '@/components/home/Hero';
import ToursSection from '@/components/home/ToursSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import AboutSisal from '@/components/home/AboutSisal';
import Testimonials from '@/components/home/Testimonials';
import Gallery from '@/components/home/Gallery';
import CTASection from '@/components/home/CTASection';
import FAQ from '@/components/home/FAQ';

export default function Home() {
  return (
    <>
      <Hero />
      <ToursSection />
      <WhyChooseUs />
      <AboutSisal />
      <Testimonials />
      <Gallery />
      <CTASection />
      <FAQ />
    </>
  );
}
