import { Fraunces, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'Dr. Mohammed Mukhtar Iftekhar — General Physician, Mumbai',
  description:
    'Official profile of Dr. Mohammed Mukhtar Iftekhar (MBBS, MD), a general physician with over a decade of experience. Consulting at Saba Clinic, Bandra West, Mumbai.',
  keywords: [
    'Dr. Mohammed Mukhtar Iftekhar',
    'Dr. Iftekhar',
    'General Physician Mumbai',
    'Saba Clinic',
    'Family Medicine',
    'Bandra Doctor',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
