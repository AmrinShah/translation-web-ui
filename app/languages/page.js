import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import LanguagesBrowser from '@/components/languages/LanguagesBrowser';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'Languages — 120+ native-fluent translators',
  description:
    'Certified translation in 120+ languages, each handled by a native-speaking professional. Spanish, French, Chinese, Arabic, Ukrainian, and more.',
};

export default function LanguagesPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="languages" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>Languages</span>
      </div>

      <LanguagesBrowser />

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 0 32px 80px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 60px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 34px; font-weight: 800; letter-spacing: -0.03em; text-wrap: balance;')}>Need a rare language pair?</h2>
          <p style={sx('font-size: 18px; color: rgba(255,255,255,0.65); margin-top: 14px;')}>Our network covers regional and low-resource languages. Ask us.</p>
          <Link href="/contact" className="hv-cream" style={sx('display: inline-block; margin-top: 26px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 15px 28px; border-radius: 12px;')}>Contact us →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
