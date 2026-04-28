'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Specialties', href: '#specialties' },
  { label: 'Experience', href: '#experience' },
  { label: 'Procedures', href: '#procedures' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-bg/85 backdrop-blur-md border-b border-ink-line'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="text-xl sm:text-2xl font-display font-bold text-accent group-hover:text-accent-light transition-colors">
              &lt;DrVK/&gt;
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-ink-secondary hover:text-ink transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold tracking-[0.5px] text-ink bg-accent hover:bg-accent-light px-5 py-2.5 rounded-md min-h-[40px] transition-colors"
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 rounded-md text-ink hover:bg-bg-soft"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-label="Close menu backdrop"
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-bg-card border-l border-ink-line shadow-xl flex flex-col">
            <div className="flex items-center justify-between p-5 border-b border-ink-line">
              <span className="text-lg font-display font-bold text-accent">&lt;DrVK/&gt;</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-2 rounded-md hover:bg-bg-soft text-ink"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col p-4 gap-1">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-md text-ink-secondary font-medium hover:bg-bg-soft hover:text-ink"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-3 text-center text-ink bg-accent hover:bg-accent-light px-4 py-3 rounded-md font-semibold tracking-[0.5px] min-h-[44px] flex items-center justify-center"
              >
                Book Consultation
              </a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
