import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { sx } from '@/lib/sx';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div style={sx('min-height: 100vh; width: 100%; display: flex; flex-direction: column;')}>
      <Navbar />
      <section style={sx('flex: 1; max-width: 720px; margin: 0 auto; padding: 120px 32px; text-align: center;')}>
        <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>404</p>
        <h1 style={sx('font-size: 44px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; margin-top: 12px; text-wrap: balance;')}>We couldn&apos;t find that page</h1>
        <p style={sx('font-size: 18px; color: #55555C; margin: 16px auto 0; max-width: 480px; text-wrap: pretty;')}>The page you&apos;re looking for may have moved. Let&apos;s get you back on track.</p>
        <div style={sx('margin-top: 28px;')}>
          <Link href="/" className="hv-primary" style={sx('display: inline-block; font-size: 16px; font-weight: 700; color: #fff; background: #1E1B4B; padding: 15px 26px; border-radius: 11px;')}>Back to home</Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
