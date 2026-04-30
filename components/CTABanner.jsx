import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="relative bg-navy-950 rounded-3xl overflow-hidden p-10 md:p-16 lg:p-20">
          {/* Decorative oversized text */}
          <div className="absolute -bottom-8 -right-8 font-display italic text-cream/[0.06] text-[180px] md:text-[280px] leading-none select-none pointer-events-none">
            care
          </div>

          <div className="relative grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-accent mb-5">
                — Schedule a visit
              </div>
              <h2 className="font-display text-4xl md:text-5xl text-cream leading-[1.05]">
                Your health,
                <br />
                <span className="italic">our priority.</span>
              </h2>
              <p className="mt-6 text-cream/70 max-w-md">
                Same-week appointments available. Walk-ins welcome between 10 AM and 1 PM,
                Monday through Saturday.
              </p>
            </div>

            <div className="md:text-right">
              <div className="inline-flex flex-col gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 px-7 py-4 bg-cream text-navy-950 rounded-full hover:bg-accent hover:text-cream transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span className="font-medium">Book an Appointment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:+912226000000"
                  className="text-cream/80 hover:text-cream link-underline text-sm md:text-right md:self-end"
                >
                  Or call directly: +91 22 2600 0000
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
