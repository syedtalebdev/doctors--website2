'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/90 backdrop-blur-md border-b border-navy-900/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 md:px-10 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-navy-900 rounded-full" />
            <div className="absolute inset-[3px] bg-cream rounded-full" />
            <span className="relative font-display font-bold text-navy-900 text-lg italic">M</span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-semibold text-navy-900 text-lg tracking-tight">
              Dr. M. M. Iftekhar
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-navy-700/70 mt-0.5">
              General Physician · Saba Clinic
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-10">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium tracking-wide link-underline ${
                    active ? 'text-navy-900' : 'text-navy-800/70 hover:text-navy-900'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 px-5 py-2.5 bg-navy-900 text-cream text-sm font-medium rounded-full hover:bg-ink transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            Book Visit
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-navy-900"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-navy-900/10 bg-cream">
          <ul className="px-6 py-6 space-y-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`block text-lg font-display ${
                    pathname === link.href ? 'text-navy-900' : 'text-navy-700'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-navy-900 text-cream text-sm rounded-full"
              >
                <Phone className="w-3.5 h-3.5" />
                Book Visit
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
