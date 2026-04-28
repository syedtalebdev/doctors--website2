import './globals.css';
import type { Metadata, Viewport } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1c1c27',
};

export const metadata: Metadata = {
  title: 'Dr. Vikram Khanna | Orthopedic Surgeon · Joint Replacement & Sports Medicine',
  description:
    'Dr. Vikram Khanna · MS (Orthopaedics), DNB. Senior orthopedic surgeon in Mumbai specializing in joint replacement, sports medicine, arthroscopy, and trauma care.',
  keywords: [
    'Dr. Vikram Khanna',
    'orthopedic surgeon Mumbai',
    'joint replacement surgeon',
    'arthroscopy specialist',
    'sports medicine doctor',
    'spine surgery',
    'knee replacement',
    'hip replacement',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-bg text-ink antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
