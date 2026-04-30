import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-navy-950 text-cream/90 mt-32 overflow-hidden">
      {/* Decorative line pattern */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-10 pt-20 pb-10">
        <div className="grid md:grid-cols-12 gap-10 mb-16">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-11 h-11 flex items-center justify-center">
                <div className="absolute inset-0 bg-cream rounded-full" />
                <span className="relative font-display font-bold text-navy-900 text-xl italic">
                  M
                </span>
              </div>
              <div>
                <div className="font-display text-2xl text-cream">Dr. M. M. Iftekhar</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-cream/50">
                  Practising at Saba Clinic · Since 2014
                </div>
              </div>
            </div>
            <p className="font-display italic text-2xl text-cream/95 leading-snug max-w-md mb-8">
              "Medicine, practiced with patience and care, becomes a quiet form of art."
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-cream/20 rounded-full flex items-center justify-center hover:bg-cream hover:text-navy-900 transition-colors"
                  aria-label="social"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-cream/50 mb-5">Navigate</h4>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About' },
                { href: '/services', label: 'Services' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/80 hover:text-cream link-underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-5">
            <h4 className="text-xs uppercase tracking-[0.25em] text-cream/50 mb-5">Reach Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span className="text-cream/80">
                  Saba Clinic, Ground Floor,
                  <br />
                  Road No. 12, Banjara Hills, Hyderabad 500034
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <a href="tel:+914023300000" className="text-cream/80 hover:text-cream">
                  +91 40 2330 0000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <a href="mailto:hello@sabaclinic.in" className="text-cream/80 hover:text-cream">
                  hello@sabaclinic.in
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                <span className="text-cream/80">
                  Mon–Sat: 9:00 AM – 8:00 PM
                  <br />
                  Sunday: 10:00 AM – 2:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/50">
          <span>© {new Date().getFullYear()} Dr. Mohammed Mukhtar Iftekhar. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-cream">
              Privacy
            </a>
            <a href="#" className="hover:text-cream">
              Terms
            </a>
            <span className="font-display italic">Care, with conviction.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
