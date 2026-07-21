import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const lg = {
  pair: 'Spanish → English', flag: '🇪🇸', badge: 'Most requested pair',
  source: 'Spanish', target: 'English',
  intro: 'USCIS-accepted certified translations from Spanish to English, completed by native Spanish-speaking professionals and delivered as a signed PDF within 24 hours.',
  reasons: [
    { icon: '🈺', title: 'Native Spanish linguists', body: 'Every translation is done by a professional who is a native Spanish speaker and expert in your document type.' },
    { icon: '🌎', title: 'All regional variants', body: 'Mexican, Castilian, Argentine, and other regional Spanish handled accurately — including local terminology.' },
    { icon: '✅', title: 'Acceptance guaranteed', body: 'Backed by a signed certificate of accuracy and our full USCIS acceptance guarantee.' },
  ],
  docs: [
    { icon: '📄', name: 'Birth certificate' }, { icon: '💍', name: 'Marriage certificate' },
    { icon: '🎓', name: 'Diploma & transcript' }, { icon: '🛂', name: 'Passport' },
    { icon: '📑', name: 'Divorce decree' }, { icon: '🕊️', name: 'Death certificate' },
    { icon: '🚔', name: 'Police clearance' }, { icon: '🏦', name: 'Bank statement' },
  ],
  faqs: [
    { q: 'Do you translate all types of Spanish?', a: 'Yes — Mexican, Castilian, Argentine, Colombian, and every regional variant. We match the translator to your document\'s origin so terminology and formatting are correct.' },
    { q: 'Will a Spanish birth certificate translation be USCIS-accepted?', a: 'Yes. Every Spanish-to-English translation includes a signed certificate of accuracy meeting USCIS requirements, with our full acceptance guarantee.' },
    { q: 'How much does Spanish translation cost?', a: 'Certified Spanish-to-English translation is $24.95 per page (up to 250 words). Most single-page documents cost one page.' },
    { q: 'How fast is delivery?', a: 'Most Spanish documents are returned within 24 hours; 12-hour expedited delivery is available for $19.95.' },
  ],
  related: [
    { flag: '🇫🇷', name: 'French → English' }, { flag: '🇧🇷', name: 'Portuguese → English' },
    { flag: '🇨🇳', name: 'Chinese → English' }, { flag: '🇸🇦', name: 'Arabic → English' },
  ],
};

export const metadata = {
  title: `Certified ${lg.source} to ${lg.target} translation`,
  description: lg.intro,
};

export function generateStaticParams() {
  return [
    'spanish', 'french', 'portuguese', 'chinese', 'arabic', 'ukrainian', 'russian', 'german',
    'hindi', 'korean', 'vietnamese', 'farsi', 'spanish-english', 'french-english',
    'portuguese-english', 'chinese-english', 'arabic-english',
  ].map((slug) => ({ slug }));
}

export default function LanguageDetailPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="languages" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span>
        <Link href="/languages" style={sx('font-weight: 500;')}>Languages</Link><span>/</span>
        <span style={sx('color: #1E1B4B; font-weight: 600;')}>{lg.pair}</span>
      </div>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 32px 32px 56px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 56px; align-items: start;')}>
        <div>
          <span style={sx('display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 100px; background: #E7E5FB; font-size: 13px; font-weight: 600; color: #1E1B4B;')}>{lg.flag} {lg.badge}</span>
          <h1 style={sx('font-size: 46px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; margin-top: 20px; text-wrap: balance;')}>Certified <span style={sx(GRAD)}>{lg.source} to {lg.target}</span> translation</h1>
          <p style={sx('font-size: 19px; line-height: 1.55; color: #55555C; margin-top: 18px; text-wrap: pretty;')}>{lg.intro}</p>
          <div style={sx('display: flex; gap: 14px; margin-top: 28px; flex-wrap: wrap;')}>
            <Link href="#order" className="hv-primary" style={sx('font-size: 16px; font-weight: 600; color: #fff; background: #1E1B4B; padding: 15px 26px; border-radius: 11px; box-shadow: 0 4px 14px rgba(30,27,75,0.2);')}>Translate {lg.source} — $24.95/page</Link>
            <Link href="/pricing" className="hv-outline" style={sx('font-size: 16px; font-weight: 600; background: #fff; padding: 15px 26px; border-radius: 11px; border: 1px solid rgba(22,22,26,0.12);')}>See pricing</Link>
          </div>
          <div style={sx('display: flex; gap: 24px; margin-top: 26px; flex-wrap: wrap; font-size: 14px; font-weight: 500; color: #55555C;')}>
            <span>✓ Native {lg.source} translators</span><span>✓ USCIS-accepted</span><span>✓ 24-hour turnaround</span>
          </div>
        </div>
        <div style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.1); border-radius: 18px; padding: 28px; box-shadow: 0 20px 50px -24px rgba(30,27,75,0.25); position: sticky; top: 96px;')}>
          <div style={sx('display: flex; align-items: center; justify-content: center; gap: 14px; padding: 8px 0 4px;')}>
            <span style={sx('font-size: 15px; font-weight: 700;')}>{lg.flag} {lg.source}</span>
            <span style={sx('color: oklch(0.55 0.17 256); font-size: 18px;')}>→</span>
            <span style={sx('font-size: 15px; font-weight: 700;')}>🇺🇸 {lg.target}</span>
          </div>
          <div style={sx('border-radius: 12px; border: 2px dashed rgba(22,22,26,0.14); background: #FBFBF9; padding: 26px; text-align: center; margin-top: 16px;')}>
            <div style={sx('font-size: 26px;')}>⬆️</div>
            <p style={sx('font-size: 14px; font-weight: 600; margin-top: 8px;')}>Drop your {lg.source} document</p>
            <p style={sx('font-size: 12px; color: #9A9A96; margin-top: 4px;')}>JPG, PNG or PDF</p>
          </div>
          <div style={sx('display: flex; justify-content: space-between; font-size: 14px; margin-top: 18px;')}><span style={sx('color: #55555C;')}>Certified translation</span><span style={sx('font-weight: 700;')}>$24.95/page</span></div>
          <div style={sx('display: flex; justify-content: space-between; font-size: 14px; margin-top: 10px;')}><span style={sx('color: #55555C;')}>Notarization</span><span style={sx('font-weight: 700;')}>+$10</span></div>
          <Link href="/order" className="hv-primary" style={sx('display: block; text-align: center; margin-top: 20px; font-weight: 600; font-size: 15px; padding: 14px; border-radius: 11px; background: #1E1B4B; color: #fff;')}>Start order</Link>
        </div>
      </section>

      <section style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em;')}>Why choose our {lg.source} translators</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 32px;')}>
            {lg.reasons.map((r) => (
              <div key={r.title} style={sx('border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 24px;')}>
                <div style={sx('font-size: 22px;')}>{r.icon}</div>
                <h3 style={sx('font-size: 17px; font-weight: 700; margin-top: 12px;')}>{r.title}</h3>
                <p style={sx('font-size: 14px; color: #55555C; margin-top: 6px; line-height: 1.5;')}>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #F6ECCF);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em;')}>{lg.source} documents we translate</h2>
          <p style={sx('font-size: 17px; color: #55555C; margin-top: 12px;')}>Dedicated pages with exact requirements for each.</p>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 28px;')}>
            {lg.docs.map((d) => (
              <Link key={d.name} href={`/documents/${slugify(d.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 16px 18px; font-weight: 600; font-size: 15px;')}><span style={sx('font-size: 18px;')}>{d.icon}</span> {d.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('max-width: 820px; margin: 0 auto; padding: 72px 32px;')}>
        <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>{lg.source} translation FAQ</h2>
        <div style={sx('margin-top: 36px; display: flex; flex-direction: column; gap: 12px;')}>
          {lg.faqs.map((f) => (
            <div key={f.q} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 24px;')}>
              <h3 style={sx('font-size: 17px; font-weight: 700;')}>{f.q}</h3>
              <p style={sx('font-size: 15px; color: #55555C; margin-top: 10px; line-height: 1.6; text-wrap: pretty;')}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 64px 32px;')}>
          <h2 style={sx('font-size: 24px; font-weight: 800; letter-spacing: -0.02em;')}>Other popular language pairs</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 24px;')}>
            {lg.related.map((rl) => (
              <Link key={rl.name} href={`/languages/${slugify(rl.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 16px 18px; font-weight: 600; font-size: 15px;')}><span style={sx('font-size: 18px;')}>{rl.flag}</span> {rl.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section id="order" style={sx('max-width: 1120px; margin: 0 auto; padding: 80px 32px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 64px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 38px; font-weight: 800; letter-spacing: -0.03em; max-width: 580px; margin: 0 auto; text-wrap: balance;')}>Translate your {lg.source} documents today</h2>
          <p style={sx('font-size: 18px; color: rgba(255,255,255,0.65); margin-top: 16px;')}>24-hour turnaround · $24.95/page · acceptance guaranteed.</p>
          <Link href="/order" className="hv-cream" style={sx('display: inline-block; margin-top: 28px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 16px 30px; border-radius: 12px;')}>Start your order →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
