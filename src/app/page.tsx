import Hero from '@/components/Hero';
import About from '@/components/About';
import Specialties from '@/components/Specialties';
import Experience from '@/components/Experience';
import Procedures from '@/components/Procedures';
import Education from '@/components/Education';
import Contact from '@/components/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Specialties />
      <Experience />
      <Procedures />
      <Education />
      <Contact />
    </>
  );
}
