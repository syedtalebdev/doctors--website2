import Image from 'next/image';
import Link from 'next/link';
import { Award, BookOpen, GraduationCap, Heart, Stethoscope, Users } from 'lucide-react';
import CTABanner from '@/components/CTABanner';

export const metadata = {
  title: 'About — Dr. Mohammed Mukhtar Iftekhar',
  description:
    'Meet Dr. Mohammed Mukhtar Iftekhar — MBBS, MD (General Medicine). A decade of compassionate general practice in Hyderabad, currently consulting at Saba Clinic, Banjara Hills.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-12 md:pt-20 pb-20 md:pb-28 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sand/40 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-6">
            — About the doctor
          </div>

          <div className="grid md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-7">
              <div className="text-xs uppercase tracking-[0.3em] text-navy-700/70 mb-3">
                MBBS · MD (General Medicine)
              </div>
              <h1 className="font-display text-navy-950 leading-[0.95]">
                <span className="block text-4xl md:text-6xl lg:text-7xl">Dr. Mohammed</span>
                <span className="block text-4xl md:text-6xl lg:text-7xl">Mukhtar</span>
                <span className="block text-5xl md:text-7xl lg:text-8xl italic text-accent mt-2">
                  Iftekhar.
                </span>
              </h1>
              <p className="mt-8 text-lg text-navy-800/80 max-w-xl leading-relaxed">
                A general physician who has built his decade-long practice around a clear
                conviction — that good medicine begins long before a prescription is written. It
                begins with presence, with attention, with the patience to truly understand
                what's happening with the person sitting across from you. Today he sees patients
                at <span className="font-semibold text-navy-950">Saba Clinic</span> in Banjara
                Hills, Hyderabad.
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/5] max-w-sm mx-auto">
                <div className="absolute inset-0 bg-accent/20 rounded-[2rem] translate-x-4 translate-y-4" />
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden">
                  <Image
                    src="/doctor.jpg"
                    alt="Dr. Mohammed Mukhtar Iftekhar"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 90vw, 400px"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bio paragraphs */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <div className="sticky top-28">
                <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
                  — The story
                </div>
                <h2 className="font-display text-4xl md:text-5xl text-navy-950 leading-tight">
                  From medical
                  <br />
                  school to <span className="italic">Saba Clinic</span>.
                </h2>
              </div>
            </div>

            <div className="md:col-span-8 space-y-6 text-navy-800/85 text-lg leading-relaxed">
              <p>
                After completing his MBBS from Osmania Medical College, Hyderabad, and pursuing
                his MD in General Medicine, Dr. Iftekhar spent five years at one of the city's
                busiest public hospitals — an experience he calls the most formative of his
                career.
              </p>
              <p>
                "You learn medicine quickly in a place like that," he reflects. "But you also
                learn what's missing — the time, the warmth, the small acts of care that turn a
                visit into something a patient remembers."
              </p>
              <p className="font-display italic text-2xl text-navy-950 border-l-4 border-accent pl-6 my-10">
                "Every patient deserves to feel heard before they're handed a prescription."
              </p>
              <p>
                In 2014, he established his own practice at Saba Clinic in Banjara Hills — a
                small, deliberately quiet space designed to do one thing well: deliver
                thoughtful general medicine to families across Hyderabad. A decade and over five
                thousand patients later, the philosophy hasn't changed.
              </p>
              <p>
                Outside of the consultation room, Dr. Iftekhar continues to publish in
                peer-reviewed journals, mentors junior doctors, and is an active member of the
                Indian Medical Association.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials grid */}
      <section className="py-20 md:py-28 bg-navy-950 text-cream">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
              — Credentials
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-tight">
              Qualifications &amp; <span className="italic">recognition</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: GraduationCap,
                year: '2008',
                title: 'MBBS',
                place: 'Osmania Medical College, Hyderabad',
              },
              {
                icon: BookOpen,
                year: '2013',
                title: 'MD General Medicine',
                place: 'Nizam’s Institute of Medical Sciences, Hyderabad',
              },
              {
                icon: Stethoscope,
                year: '2014',
                title: 'Established practice at Saba Clinic',
                place: 'Banjara Hills, Hyderabad',
              },
              {
                icon: Award,
                year: '2018',
                title: 'IMA Excellence Award',
                place: 'Indian Medical Association',
              },
              {
                icon: Heart,
                year: '2021',
                title: 'Fellowship in Family Medicine',
                place: 'College of GPs, India',
              },
              {
                icon: Users,
                year: '2024',
                title: '5,000+ Patients Served',
                place: 'A decade of trusted care',
              },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="relative border border-cream/15 rounded-2xl p-7 hover:border-accent transition-colors group"
                >
                  <div className="flex items-start justify-between mb-6">
                    <Icon className="w-8 h-8 text-accent" />
                    <span className="font-display text-3xl text-cream/30 group-hover:text-cream/60 transition">
                      {c.year}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl mb-2">{c.title}</h3>
                  <p className="text-sm text-cream/60">{c.place}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image collage */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-xs uppercase tracking-[0.3em] text-accent mb-4">
            — At the clinic
          </div>
          <h2 className="font-display text-4xl md:text-5xl text-navy-950 leading-tight max-w-3xl mb-12">
            A look inside the <span className="italic">consulting room</span>.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden md:row-span-2 md:aspect-auto">
              <Image
                src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80"
                alt="Doctor checking patient blood pressure"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?auto=format&fit=crop&w=600&q=80"
                alt="Stethoscope on chart"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-navy-950 text-cream flex items-center justify-center p-8">
              <div>
                <div className="font-display text-6xl text-accent">10+</div>
                <div className="text-xs uppercase tracking-[0.2em] mt-2 text-cream/70">
                  Years in practice
                </div>
              </div>
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=600&q=80"
                alt="Doctor writing notes"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=600&q=80"
                alt="Clinic interior"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
