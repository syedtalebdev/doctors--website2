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
              <span className="font-semibold text-navy-950"> Saba Clinic, Mumbai</span>. Known for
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
              {/* Big serif word behind */}
              <div className="absolute -top-4 -left-8 font-display text-[140px] md:text-[200px] leading-none italic text-navy-900/5 select-none pointer-events-none">
                Care.
              </div>

              {/* Photo frame */}
              <div className="relative aspect-[4/5] max-w-md mx-auto">
                {/* Decorative rotating ring */}
                <div className="absolute -inset-6 rounded-full border border-navy-900/10 animate-slow-spin" />
                <div className="absolute -inset-2 rounded-[2rem] border border-accent/30" />

                {/* Photo */}
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-navy-100">
                  <Image
                    src="/doctor.jpg"
                    alt="Dr. Mohammed Mukhtar Iftekhar — General Physician"
                    fill
                    priority
                    className="object-cover"
                  />
                  {/* Soft tonal overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />
                </div>

                {/* Floating credential card */}
                <div className="absolute -bottom-6 -left-8 bg-cream border border-navy-900/10 rounded-2xl px-5 py-4 shadow-xl shadow-navy-900/10 max-w-[220px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-accent animate-shimmer" />
                    <span className="text-[10px] uppercase tracking-[0.2em] text-navy-700/70">
                      Verified
                    </span>
                  </div>
                  <div className="font-display text-lg leading-tight text-navy-950">
                    MBBS, MD (General Medicine)
                  </div>
                  <div className="text-xs text-navy-700/70 mt-1">Reg. MMC No. 2014/MUM</div>
                </div>

                {/* Floating quote card */}
                <div className="absolute -top-6 -right-4 md:-right-12 bg-navy-950 text-cream rounded-2xl px-5 py-4 shadow-2xl max-w-[200px] hidden sm:block">
                  <div className="font-display italic text-base leading-snug">
                    "Listen first.
                    <br />
                    Diagnose well."
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-cream/60 mt-2">
                    — Dr. Iftekhar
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
