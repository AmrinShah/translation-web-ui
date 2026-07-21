import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DocumentsBrowser from '@/components/documents/DocumentsBrowser';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'Documents we translate',
  description:
    'Certified, USCIS-accepted translation for birth and marriage certificates, diplomas, transcripts, passports, bank statements, and more — from $24.95/page.',
};

export default function DocumentsPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="documents" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>Documents</span>
      </div>

      <DocumentsBrowser />

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 0 32px 80px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 60px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 34px; font-weight: 800; letter-spacing: -0.03em; text-wrap: balance;')}>Don&apos;t see your document?</h2>
          <p style={sx('font-size: 18px; color: rgba(255,255,255,0.65); margin-top: 14px;')}>We translate virtually any document type. Upload it for an instant quote.</p>
          <Link href="/order" className="hv-cream" style={sx('display: inline-block; margin-top: 26px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 15px 28px; border-radius: 12px;')}>Get a quote →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
