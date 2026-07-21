import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import FooterSimple from '@/components/layout/FooterSimple';
import OrderClient from '@/components/order/OrderClient';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'Start your certified translation',
  description:
    'Upload your document, choose add-ons, and get an instant price. Certified translation from $24.95/page — no account needed to start.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const stepNav = [
  { n: '1', label: 'Upload', bg: '#1E1B4B', fg: '#fff', bd: '#1E1B4B', tc: '#1E1B4B', line: true },
  { n: '2', label: 'Details', bg: '#fff', fg: '#9A9A96', bd: 'rgba(22,22,26,0.2)', tc: '#9A9A96', line: true },
  { n: '3', label: 'Payment', bg: '#fff', fg: '#9A9A96', bd: 'rgba(22,22,26,0.2)', tc: '#9A9A96', line: false },
];

const NAV_RIGHT = [{ label: 'Need help?', href: '/contact' }];

export default function OrderPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar right={NAV_RIGHT} />

      <section style={sx('max-width: 1080px; margin: 0 auto; padding: 40px 32px 8px;')}>
        <Link href="/" className="link" style={sx('font-size: 14px; font-weight: 600;')}>← Back to home</Link>
        <h1 style={sx('font-size: 40px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; margin-top: 16px;')}>Start your <span style={sx(GRAD)}>certified translation</span></h1>

        <div style={sx('display: flex; align-items: center; gap: 8px; margin-top: 28px; max-width: 640px;')}>
          {stepNav.map((st) => (
            <div key={st.n} style={sx('display: flex; align-items: center; gap: 8px; flex: 1;')}>
              <span style={sx(`width: 30px; height: 30px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 14px; font-weight: 700; background: ${st.bg}; color: ${st.fg}; border: 1.5px solid ${st.bd};`)}>{st.n}</span>
              <span style={sx(`font-size: 13.5px; font-weight: 600; color: ${st.tc}; white-space: nowrap;`)}>{st.label}</span>
              {st.line && <span style={sx('flex: 1; height: 2px; background: rgba(22,22,26,0.1); margin: 0 4px;')}></span>}
            </div>
          ))}
        </div>
      </section>

      <OrderClient />

      <FooterSimple>
        {' '}·{' '}
        <Link href="/contact" className="link" style={sx('font-weight: 600;')}>Contact support</Link>
      </FooterSimple>
    </div>
  );
}
