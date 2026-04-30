import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background ornaments */}
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-rose/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-40 w-80 h-80 bg-navy-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 pt-12 md:pt-20 pb-16">
        {/* Top eyebrow row */}
        <div className="flex items-center justify-between mb-12 md:mb-20">
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-navy-700/70">
            <span className="w-8 h-px bg-navy-700/40" />
            MBBS · MD · General Physician
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs text-navy-700/70">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            Now accepting new patients
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
          {/* Left text */}
          <div className="md:col-span-6 lg:col-span-5 order-2 md:order-1">
            <div className="text-xs uppercase tracking-[0.3em] text-accent mb-5">— The doctor</div>
            <h1 className="font-display font-light text-navy-950 leading-[0.95] tracking-tight">
              <span className="block text-4xl sm:text-5xl lg:text-6xl">Dr. Mohammed</span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl">Mukhtar</span>
              <span className="block text-5xl sm:text-6xl lg:text-7xl italic text-accent mt-2">
                Iftekhar.
              </span>
            </h1>

            <p className="mt-8 text-base md:text-lg text-navy-800/80 leading-relaxed max-w-md">
              A general physician with over a decade of clinical practice — currently consulting at
              <span className="font-semibold text-navy-950"> Saba Clinic, Hyderabad</span>. Known for
              thoughtful diagnoses, unhurried consultations, and a genuinely personal approach to
              everyday illness, chronic care, and family wellness.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 px-7 py-4 bg-navy-900 text-cream rounded-full hover:bg-ink transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span className="text-sm font-medium">Book an Appointment</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-navy-900 link-underline text-sm font-medium"
              >
                Meet the Doctor
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick badges */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { num: '10+', label: 'Years\nExperience' },
                { num: '5K+', label: 'Patients\nCared For' },
                { num: '4.9', label: 'Patient\nRating' },
              ].map((s) => (
                <div key={s.num} className="border-l border-navy-900/15 pl-4">
                  <div className="font-display text-3xl text-navy-950">{s.num}</div>
                  <div className="text-[11px] uppercase tracking-wider text-navy-700/70 whitespace-pre-line mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right image */}
          <div className="md:col-span-6 lg:col-span-7 order-1 md:order-2">
            <div className="relative">
              {/* Photo frame */}
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                {/* Monvit-style organic blob behind photo */}
                <div className="blob -inset-6 md:-inset-10" />

                {/* Photo */}
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden bg-navy-100 z-10">
                  <Image
                    src="/doctor.jpg"
                    alt="Dr. Mohammed Mukhtar Iftekhar — General Physician"
                    fill
                    priority
                    className="object-cover"
                  />
                  {/* Soft tonal overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/15 via-transparent to-transparent" />
                </div>

                {/* Floating credential card */}
                <div className="absolute -bottom-6 -left-8 z-20 bg-white border border-navy-100 rounded-2xl px-5 py-4 shadow-[0_20px_50px_-12px_rgba(15,27,31,0.18)] max-w-[230px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-navy-700/70 font-medium">
                      Verified
                    </span>
                  </div>
                  <div className="font-display font-semibold text-base leading-tight text-navy-950">
                    MBBS, MD · General Medicine
                  </div>
                  <div className="text-xs text-navy-700/70 mt-1">Reg. TSMC · Active</div>
                </div>

                {/* Floating rating card */}
                <div className="absolute -top-6 -right-4 md:-right-12 z-20 bg-navy-950 text-white rounded-2xl px-5 py-4 shadow-[0_20px_50px_-12px_rgba(15,27,31,0.35)] max-w-[210px] hidden sm:block">
                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg
                        key={i}
                        className="w-3.5 h-3.5 text-accent"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.539 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="font-display font-semibold text-base leading-snug">
                    4.9 patient rating
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/60 mt-1">
                    Across 5,000+ visits
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
