import { ArrowRight, Phone } from 'lucide-react';
import RotatingRole from './RotatingRole';

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: '#',
    path: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    path: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    path: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </>
    ),
  },
];

function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-hero-gradient overflow-hidden"
    >
      {/* Soft top fade so navbar blends */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-bg-deep to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: About */}
          <div className="lg:col-span-7 fade-up">
            <p className="text-base sm:text-lg text-ink-secondary mb-2 font-medium">
              Hi, I am
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-ink mb-3">
              Dr. Vikram Khanna
            </h1>

            <h2 className="text-lg sm:text-xl lg:text-2xl font-medium text-ink-secondary mb-6 min-h-[2em]">
              I am a&nbsp;
              <RotatingRole />
            </h2>

            <p className="text-base sm:text-lg text-ink-secondary leading-[1.7] max-w-xl mb-8">
              Senior orthopedic surgeon with{' '}
              <span className="text-ink font-semibold">17+ years</span> of clinical experience.
              I specialize in joint replacement, sports injuries, arthroscopy, and complex
              trauma. My focus is on getting patients back to the activities they love —
              quickly, safely, and with the minimum intervention possible.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href="#contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-accent hover:bg-accent-light text-ink font-semibold tracking-[0.5px] px-7 py-3 rounded-md min-h-[44px] shadow-lg shadow-accent/30 transition-colors"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+919820011111"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 border border-ink-line hover:border-accent text-ink-secondary hover:text-ink font-semibold tracking-[0.5px] px-6 py-3 rounded-md min-h-[44px] transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 98200 11111
              </a>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.18em] text-ink-dim font-medium">
                Connect
              </span>
              <span className="h-px w-10 bg-ink-line" />
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-full border border-ink-line hover:border-accent hover:text-accent-light flex items-center justify-center text-ink-secondary transition-colors"
                >
                  <SocialIcon>{s.path}</SocialIcon>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Photo */}
          <div className="lg:col-span-5 fade-up-d2">
            <div className="relative max-w-sm sm:max-w-md mx-auto lg:max-w-none lg:ml-auto">
              {/* Glow background */}
              <div className="absolute -inset-6 bg-accent/15 rounded-full blur-3xl -z-10" />

              {/* Gradient ring */}
              <div className="gradient-ring glow-purple aspect-square rounded-full">
                <div className="relative aspect-square rounded-full overflow-hidden bg-bg-card">
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&h=900&fit=crop&q=85"
                    alt="Dr. Vikram Khanna — Orthopedic Surgeon"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-2 sm:translate-x-0 bg-bg-card border border-ink-line rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3 whitespace-nowrap">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-ink-dim">
                    Available
                  </div>
                  <div className="text-sm font-semibold text-ink">
                    Mon – Sat · 10am–8pm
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
