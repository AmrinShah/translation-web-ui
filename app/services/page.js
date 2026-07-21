import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

export const metadata = {
  title: 'Translation services',
  description:
    'Certified, notarized, USCIS, legal, academic, and business translation services — each tuned to what the receiving authority requires.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const services = [
  { icon: '📜', tint: '#EEF1FB', price: 'From $24.95/pg', title: 'Certified translation', body: 'Word-for-word translation with a signed certificate of accuracy — accepted by USCIS and government agencies.', tags: ['USCIS', 'Certificate of accuracy', '24h'] },
  { icon: '🖋️', tint: '#F0EFFB', price: 'From $34.95/pg', title: 'Notarized translation', body: 'A certified translation with a notary seal, valid in all 50 states — required by some schools and courts.', tags: ['Notary seal', '50 states', 'Certified'] },
  { icon: '🛂', tint: '#EFF6FB', price: 'From $24.95/pg', title: 'USCIS immigration', body: 'Purpose-built for green cards, visas, asylum, and citizenship — formatted to prevent RFEs.', tags: ['Green card', 'Visa', 'Asylum'] },
  { icon: '⚖️', tint: '#FBF0EF', price: 'Custom', title: 'Legal translation', body: 'Contracts, filings, and evidence handled by legal-domain linguists with confidentiality guaranteed.', tags: ['Contracts', 'Litigation', 'NDA'] },
  { icon: '🎓', tint: '#EFFBF3', price: 'From $24.95/pg', title: 'Academic & credential', body: 'Diplomas and transcripts formatted for WES evaluation and university admissions.', tags: ['WES-ready', 'Transcripts', 'Diplomas'] },
  { icon: '🏢', tint: '#FBF7EF', price: 'Custom', title: 'Business & localization', body: 'Bulk workflows, API, and full website localization for teams operating globally.', tags: ['API', 'Bulk', 'Localization'] },
];

const certifiedFor = ['USCIS & immigration filings', 'Court submissions', 'University admissions', 'Licensing boards'];
const standardFor = ['Internal business docs', 'Personal correspondence', 'Marketing content', 'Website copy'];
const industries = [
  { icon: '🛂', name: 'Immigration' }, { icon: '🎓', name: 'Academic' },
  { icon: '💼', name: 'Financial' }, { icon: '🏥', name: 'Medical' },
];

export default function ServicesPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="services" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>Services</span>
      </div>

      <section style={sx('max-width: 900px; margin: 0 auto; padding: 40px 32px 8px; text-align: center;')}>
        <h1 style={sx('font-size: 52px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>Translation services <span style={sx(GRAD)}>built for approval</span></h1>
        <p style={sx('font-size: 20px; line-height: 1.5; color: #55555C; margin: 20px auto 0; max-width: 620px; text-wrap: pretty;')}>Whatever the authority — immigration, courts, universities, or business — there&apos;s a service tuned to what they require.</p>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 40px 32px 40px;')}>
        <div style={sx('display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px;')}>
          {services.map((s) => (
            <Link key={s.title} href={`/services/${slugify(s.title)}`} className="hv-card" style={sx('display: block; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 18px; padding: 32px;')}>
              <div style={sx('display: flex; align-items: center; justify-content: space-between;')}>
                <div style={sx(`width: 48px; height: 48px; border-radius: 12px; background: ${s.tint}; display: flex; align-items: center; justify-content: center; font-size: 22px;`)}>{s.icon}</div>
                <span style={sx('font-size: 14px; font-weight: 700; color: #1E1B4B;')}>{s.price}</span>
              </div>
              <h2 style={sx('font-size: 23px; font-weight: 800; letter-spacing: -0.02em; margin-top: 20px;')}>{s.title}</h2>
              <p style={sx('font-size: 16px; color: #55555C; margin-top: 10px; line-height: 1.55; text-wrap: pretty;')}>{s.body}</p>
              <div style={sx('display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px;')}>
                {s.tags.map((t) => (
                  <span key={t} style={sx('font-size: 13px; font-weight: 600; color: #45454C; background: #F4F4F1; padding: 6px 12px; border-radius: 100px;')}>{t}</span>
                ))}
              </div>
              <span className="link" style={sx('display: inline-block; font-weight: 600; font-size: 15px; margin-top: 20px;')}>Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #D5EEDD); border-top: 1px solid rgba(22,22,26,0.06); border-bottom: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>Certified vs. standard — which do you need?</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; max-width: 860px; margin: 40px auto 0;')}>
            <div style={sx('border: 1px solid rgba(22,22,26,0.1); border-radius: 16px; padding: 28px;')}>
              <h3 style={sx('font-size: 20px; font-weight: 800;')}>Certified</h3>
              <p style={sx('font-size: 15px; color: #55555C; margin-top: 8px;')}>Literal, word-for-word with a signed certificate of accuracy.</p>
              <div style={sx('margin-top: 18px; display: flex; flex-direction: column; gap: 10px;')}>
                {certifiedFor.map((c) => (
                  <div key={c} style={sx('font-size: 15px; display: flex; gap: 10px;')}><span>✓</span>{c}</div>
                ))}
              </div>
            </div>
            <div style={sx('border: 1px solid rgba(22,22,26,0.1); border-radius: 16px; padding: 28px;')}>
              <h3 style={sx('font-size: 20px; font-weight: 800;')}>Standard</h3>
              <p style={sx('font-size: 15px; color: #55555C; margin-top: 8px;')}>Fluent, interpretive translation for everyday use.</p>
              <div style={sx('margin-top: 18px; display: flex; flex-direction: column; gap: 10px;')}>
                {standardFor.map((c) => (
                  <div key={c} style={sx('font-size: 15px; display: flex; gap: 10px;')}><span>✓</span>{c}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
        <h2 style={sx('font-size: 24px; font-weight: 800; letter-spacing: -0.02em;')}>Browse by industry</h2>
        <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 24px;')}>
          {industries.map((i) => (
            <Link key={i.name} href={`/services/${slugify(i.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 18px; font-weight: 600; font-size: 15px; background: #fff;')}>
              <span style={sx('font-size: 18px;')}>{i.icon}</span>{i.name}
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
