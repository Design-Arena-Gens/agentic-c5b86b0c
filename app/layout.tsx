import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans'
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif'
});

export const metadata: Metadata = {
  title: 'Carol Boys • Holiday Vocal Ensemble',
  description:
    'Carol Boys is a contemporary caroling ensemble bringing modern harmonies and winter warmth to events across the city.',
  metadataBase: new URL('https://agentic-c5b86b0c.vercel.app'),
  openGraph: {
    title: 'Carol Boys • Holiday Vocal Ensemble',
    description:
      'Experience the magic of Carol Boys — a modern caroling group delivering sparkling harmonies for festive gatherings.',
    url: 'https://agentic-c5b86b0c.vercel.app',
    siteName: 'Carol Boys',
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Carol Boys • Holiday Vocal Ensemble',
    description:
      'Experience the magic of Carol Boys — a modern caroling group delivering sparkling harmonies for festive gatherings.'
  },
  icons: {
    icon: '/favicon.svg'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
