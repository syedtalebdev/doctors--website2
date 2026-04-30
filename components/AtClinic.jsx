import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AtClinic() {
  return (
    <section className="relative py-24 md:py-32 bg-navy-950 text-cream overflow-hidden">
      {/* Decorative grain */}
      <div className="absolute inset-0 grain pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        {/* Marquee strip */}
        <div className="overflow-hidden mb-20 -mx-6 md:-mx-10">
          <div className="marquee-track flex whitespace-nowrap items-center gap-12 text-cream/40">
            {Array.from({ length: 2 }).map((_, repeat) => (
              <div key={repeat} className="flex items-center gap-12 shrink-0">
                {[
                  'Dr. M. M. Iftekhar',
                  'MBBS · MD',
                  '10+ years',
                  'At Saba Clinic, Hyderabad',
                  'Family medicine',
                  'Listening, first',
                ].map((t, i) => (
                  <div key={i} className="flex items-center gap-12 shrink-0">
                    <span className="font-display italic text-5xl md:text-6xl">{t}</span>
                    <span className="w-2 h-2 rounded-full bg-accent" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-center">
          {/* Left big image */}
          <div className="md:col-span-7 relative">
            <div className="aspect-[4/3] relative rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1400&q=80"
                alt="Doctor consulting with patient"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
            {/* Smaller floating image */}
            <div className="hidden md:block absolute -bottom-12 -right-10 w-56 aspect-[3/4] rounded-2xl overflow-hidden border-8 border-navy-950">
              <Image
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=600&q=80"
                alt="Stethoscope"
                fill
                className="object-cover"
                sizes="220px"
              />
            </div>
          </div>

          {/* Right text */}
          <div className="md:col-span-5 md:pl-8">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-5">
              — His philosophy
            </div>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.1]">
              Medicine should feel
              <span className="italic text-accent"> human</span>, not clinical.
            </h2>
            <p className="mt-6 text-cream/70 leading-relaxed">
              Dr. Iftekhar built his practice around a simple idea: spend more time with each
              patient. No rushed visits. No vague diagnoses. Just thoughtful, evidence-based
              medicine delivered with warmth — the way it should be. Today he sees patients out of
              Saba Clinic in Hyderabad.
            </p>

            <div className="mt-10 space-y-5">
              {[
                {
                  k: 'Unhurried consultations',
                  v: 'Up to 30 minutes per visit, never less than 15.',
                },
                {
                  k: 'Same-day reports',
                  v: 'Most blood work and screenings are reviewed within hours.',
                },
                {
                  k: 'Honest, clear advice',
                  v: 'No upselling tests. No unnecessary referrals.',
                },
              ].map((item) => (
                <div key={item.k} className="flex gap-4 border-t border-cream/10 pt-5">
                  <div className="w-1 bg-accent shrink-0" />
                  <div>
                    <div className="font-display text-lg">{item.k}</div>
                    <div className="text-sm text-cream/60 mt-1">{item.v}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-2 text-cream link-underline"
            >
              Read the full profile
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
