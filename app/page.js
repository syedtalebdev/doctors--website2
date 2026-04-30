import Hero from '@/components/Hero';
import ServicesPreview from '@/components/ServicesPreview';
import AtClinic from '@/components/AtClinic';
import Testimonials from '@/components/Testimonials';
import CTABanner from '@/components/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <AtClinic />
      <Testimonials />
      <CTABanner />
    </>
  );
}
