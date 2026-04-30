import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Display: Plus Jakarta Sans — clean, modern healthcare-aesthetic sans.
const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

// Body: Inter — neutral, readable workhorse.
const body = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'Dr. Mohammed Mukhtar Iftekhar — General Physician, Hyderabad',
  description:
    'Official profile of Dr. Mohammed Mukhtar Iftekhar (MBBS, MD), a general physician with over a decade of experience. Consulting at Saba Clinic, Banjara Hills, Hyderabad.',
  keywords: [
    'Dr. Mohammed Mukhtar Iftekhar',
    'Dr. Iftekhar',
    'General Physician Hyderabad',
    'Saba Clinic',
    'Family Medicine',
    'Banjara Hills Doctor',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-cream text-ink antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
