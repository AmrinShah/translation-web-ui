import Link from 'next/link';
import { sx } from '@/lib/sx';

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { t: 'Certified', href: '/services/certified' },
      { t: 'Notarized', href: '/services/notarized' },
      { t: 'USCIS', href: '/services/uscis' },
      { t: 'Legal', href: '/services/legal' },
      { t: 'All services', href: '/services' },
    ],
  },
  {
    title: 'Documents',
    links: [
      { t: 'Birth certificate', href: '/documents/birth-certificate' },
      { t: 'Marriage', href: '/documents/marriage' },
      { t: 'Diploma', href: '/documents/diploma' },
      { t: 'Passport', href: '/documents/passport' },
      { t: 'All documents', href: '/documents' },
    ],
  },
  {
    title: 'Languages',
    links: [
      { t: 'Spanish', href: '/languages/spanish' },
      { t: 'French', href: '/languages/french' },
      { t: 'Chinese', href: '/languages/chinese' },
      { t: 'Arabic', href: '/languages/arabic' },
      { t: 'All languages', href: '/languages' },
    ],
  },
  {
    title: 'Company',
    links: [
      { t: 'About', href: '/about' },
      { t: 'Resources', href: '/resources' },
      { t: 'Pricing', href: '/pricing' },
      { t: 'FAQ', href: '/faq' },
      { t: 'Contact', href: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
      <div style={sx('max-width: 1200px; margin: 0 auto; padding: 64px 32px 40px; display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr 1fr; gap: 32px;')}>
        <div>
          <Link href="/" style={sx('display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 18px; letter-spacing: -0.02em;')}>
            <span style={sx('width: 24px; height: 24px; border-radius: 6px; background: oklch(0.55 0.17 256); display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 13px;')}>V</span>
            Verbatim
          </Link>
          <p style={sx('font-size: 14px; line-height: 1.6; color: #55555C; margin-top: 14px; max-width: 240px;')}>
            Certified, USCIS-accepted translations delivered in 24 hours.
          </p>
        </div>

        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h4 style={sx('font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #9A9A96;')}>{col.title}</h4>
            <div style={sx('display: flex; flex-direction: column; gap: 10px; margin-top: 16px;')}>
              {col.links.map((ln) => (
                <Link key={ln.t} href={ln.href} className="hv-flink" style={sx('font-size: 14px; color: #45454C;')}>
                  {ln.t}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={sx('max-width: 1200px; margin: 0 auto; padding: 24px 32px; border-top: 1px solid rgba(22,22,26,0.06); display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; font-size: 13px; color: #9A9A96;')}>
        <span>© 2026 Verbatim Translations, Inc.</span>
        <span style={sx('display: flex; gap: 20px;')}>
          <Link href="#">Privacy</Link> <Link href="#">Terms</Link> <Link href="/faq">Acceptance guarantee</Link>
        </span>
      </div>
    </footer>
  );
}
