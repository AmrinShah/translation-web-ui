import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Verbatim — Certified translations in 120+ languages',
    template: '%s · Verbatim Translations',
  },
  description:
    'Certified, USCIS-accepted translations delivered in 24 hours. Human translators backed by AI review, transparent per-page pricing, and a 100% acceptance guarantee.',
  metadataBase: new URL('https://verbatim.example'),
  openGraph: {
    title: 'Verbatim — Certified translations in 120+ languages',
    description:
      'Certified, USCIS-accepted translations delivered in 24 hours — transparent pricing, zero quote forms, guaranteed acceptance.',
    siteName: 'Verbatim Translations',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
