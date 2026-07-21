import Link from 'next/link';
import { sx } from '@/lib/sx';

const NAV_LINKS = [
  { key: 'services', label: 'Services', href: '/services' },
  { key: 'documents', label: 'Documents', href: '/documents' },
  { key: 'languages', label: 'Languages', href: '/languages' },
  { key: 'pricing', label: 'Pricing', href: '/pricing' },
  { key: 'resources', label: 'Resources', href: '/resources' },
];

const DEFAULT_RIGHT = [
  { label: 'Sign in', href: '/order' },
  { label: 'Order now', href: '/order', primary: true },
];

export default function Navbar({ active = null, caret = false, right = DEFAULT_RIGHT }) {
  return (
    <header
      style={sx(
        'position: sticky; top: 0; z-index: 50; backdrop-filter: saturate(180%) blur(12px); background: rgba(251,251,249,0.8); border-bottom: 1px solid rgba(22,22,26,0.07);'
      )}
    >
      <nav style={sx('max-width: 1200px; margin: 0 auto; padding: 16px 32px; display: flex; align-items: center; gap: 40px;')}>
        <Link href="/" style={sx('display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 19px; letter-spacing: -0.02em;')}>
          <span style={sx('width: 26px; height: 26px; border-radius: 7px; background: oklch(0.55 0.17 256); display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 14px; font-weight: 800;')}>V</span>
          Verbatim
        </Link>

        <div style={sx('display: flex; align-items: center; gap: 28px; font-size: 15px; font-weight: 500; color: #45454C;')}>
          {NAV_LINKS.map((l) => {
            const isActive = active === l.key;
            const hasCaret = caret && (l.key === 'services' || l.key === 'documents');
            const base = isActive ? 'color: #1E1B4B; font-weight: 600;' : '';
            const layout = hasCaret ? 'display: inline-flex; align-items: center; gap: 5px;' : '';
            return (
              <Link key={l.key} href={l.href} style={sx(layout + base)}>
                {l.label}
                {hasCaret && <span style={sx('opacity:0.5; font-size:11px;')}>▾</span>}
              </Link>
            );
          })}
        </div>

        <div style={sx('margin-left: auto; display: flex; align-items: center; gap: 16px;')}>
          {right.map((r) =>
            r.primary ? (
              <Link
                key={r.label}
                href={r.href}
                className="hv-primary"
                style={sx('font-size: 15px; font-weight: 600; color: #fff; background: #1E1B4B; padding: 10px 18px; border-radius: 9px;')}
              >
                {r.label}
              </Link>
            ) : (
              <Link key={r.label} href={r.href} style={sx('font-size: 15px; font-weight: 600; color: #1E1B4B;')}>
                {r.label}
              </Link>
            )
          )}
        </div>
      </nav>
    </header>
  );
}
