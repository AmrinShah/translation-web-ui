import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

const doc = {
  name: 'Birth Certificate',
  short: 'birth certificate',
  icon: '📄',
  category: 'Vital record',
  price: '$24.95',
  turnaround: '24-hour turnaround',
  h1: 'Certified birth certificate translation',
  intro: 'A USCIS-accepted, word-for-word certified translation of your birth certificate — including seals, stamps, and marginal notes — delivered as a signed PDF within 24 hours.',
  reqHeading: 'What USCIS requires for a birth certificate translation',
  reqIntro: 'Birth certificates are the most-requested document in immigration filings, and small formatting mistakes cause RFEs. Here is exactly what your translation must include.',
  requirements: [
    { title: 'Complete, literal translation', body: 'Every field, seal, and handwritten note must be translated — not summarized. Illegible sections are marked "[illegible]".' },
    { title: 'Certificate of accuracy', body: 'A signed statement from the translator attesting to competency and completeness, on company letterhead.' },
    { title: 'Matching layout', body: 'The translation mirrors the original layout so an officer can compare fields side by side.' },
    { title: 'Translator credentials', body: 'Full name, signature, and contact details of the certifying translator or agency.' },
  ],
  steps: [
    { n: '1', title: 'Upload a photo or scan', body: 'A clear phone photo works. We handle any source language and format.' },
    { n: '2', title: 'We translate & certify', body: 'A native translator completes it and we attach the certificate of accuracy.' },
    { n: '3', title: 'Download your PDF', body: 'Receive your certified translation, ready to submit — usually within 24 hours.' },
  ],
  combos: [
    'Spanish → English', 'Portuguese → English', 'French → English', 'Arabic → English',
    'Chinese → English', 'Russian → English', 'Amharic → English', 'Tagalog → English',
  ],
  faqs: [
    { q: 'Will USCIS accept this birth certificate translation?', a: 'Yes. Every translation includes a signed certificate of accuracy that meets USCIS requirements, backed by our full acceptance guarantee.' },
    { q: 'Do I need the original or is a photo enough?', a: 'A clear photo or scan is enough. We translate from the image — you keep your original document.' },
    { q: 'Is one birth certificate one page?', a: 'Almost always yes. A page is up to 250 words; standard birth certificates fall well within that, so most cost a single page.' },
    { q: 'Do I need notarization too?', a: 'USCIS does not require notarization for translations. Some schools, courts, and foreign consulates do — you can add it for $10.' },
  ],
  related: [
    { icon: '💍', name: 'Marriage certificate' }, { icon: '📑', name: 'Divorce decree' },
    { icon: '🕊️', name: 'Death certificate' }, { icon: '🛂', name: 'Passport' },
  ],
};

export const metadata = {
  title: `${doc.h1}`,
  description: doc.intro,
};

export function generateStaticParams() {
  return [
    'birth-certificate', 'marriage-certificate', 'marriage', 'divorce-decree', 'death-certificate',
    'passport', 'diploma-transcript', 'diploma', 'bank-statement', 'police-clearance',
    'asylum-documents', 'adoption-papers', 'academic-transcript', 'college-application',
    'enrollment-letter', 'financial-statement', 'medical-records', 'vaccination-record',
  ].map((slug) => ({ slug }));
}

export default function DocumentDetailPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="documents" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span>
        <Link href="/documents" style={sx('font-weight: 500;')}>Documents</Link><span>/</span>
        <span style={sx('color: #1E1B4B; font-weight: 600;')}>{doc.name}</span>
      </div>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 32px 32px 56px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 56px; align-items: start;')}>
        <div>
          <span style={sx('display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 100px; background: #fff; border: 1px solid rgba(22,22,26,0.08); font-size: 13px; font-weight: 600; color: #45454C;')}>{doc.icon} {doc.category}</span>
          <h1 style={sx('font-size: 48px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; margin-top: 20px; text-wrap: balance;')}>{doc.h1}</h1>
          <p style={sx('font-size: 19px; line-height: 1.55; color: #55555C; margin-top: 18px; text-wrap: pretty;')}>{doc.intro}</p>
          <div style={sx('display: flex; gap: 14px; margin-top: 28px; flex-wrap: wrap;')}>
            <Link href="#order" className="hv-primary" style={sx('font-size: 16px; font-weight: 600; color: #fff; background: #1E1B4B; padding: 15px 26px; border-radius: 11px; box-shadow: 0 4px 14px rgba(22,22,26,0.18);')}>Translate my {doc.short} — {doc.price}</Link>
            <Link href="#how" className="hv-outline" style={sx('font-size: 16px; font-weight: 600; background: #fff; padding: 15px 26px; border-radius: 11px; border: 1px solid rgba(22,22,26,0.12);')}>How it works</Link>
          </div>
          <div style={sx('display: flex; gap: 24px; margin-top: 26px; flex-wrap: wrap; font-size: 14px; font-weight: 500; color: #55555C;')}>
            <span>✓ {doc.turnaround}</span><span>✓ USCIS-accepted</span><span>✓ Certified human translators</span>
          </div>
        </div>
        <div style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.1); border-radius: 18px; padding: 28px; box-shadow: 0 20px 50px -24px rgba(22,22,26,0.25); position: sticky; top: 96px;')}>
          <h3 style={sx('font-size: 17px; font-weight: 700;')}>Instant quote</h3>
          <div style={sx('border-radius: 12px; border: 2px dashed rgba(22,22,26,0.14); background: #FBFBF9; padding: 26px; text-align: center; margin-top: 16px;')}>
            <div style={sx('font-size: 26px;')}>⬆️</div>
            <p style={sx('font-size: 14px; font-weight: 600; margin-top: 8px;')}>Drop your {doc.short} here</p>
            <p style={sx('font-size: 12px; color: #9A9A96; margin-top: 4px;')}>JPG, PNG or PDF · any language</p>
          </div>
          <div style={sx('display: flex; justify-content: space-between; font-size: 14px; margin-top: 18px;')}><span style={sx('color: #55555C;')}>Certified translation</span><span style={sx('font-weight: 700;')}>{doc.price}/page</span></div>
          <div style={sx('display: flex; justify-content: space-between; font-size: 14px; margin-top: 10px;')}><span style={sx('color: #55555C;')}>Notarization</span><span style={sx('font-weight: 700;')}>+$10</span></div>
          <div style={sx('display: flex; justify-content: space-between; font-size: 14px; margin-top: 10px;')}><span style={sx('color: #55555C;')}>Expedited (12h)</span><span style={sx('font-weight: 700;')}>+$19.95</span></div>
          <Link href="/order" className="hv-primary" style={sx('display: block; text-align: center; margin-top: 20px; font-weight: 600; font-size: 15px; padding: 14px; border-radius: 11px; background: #1E1B4B; color: #fff;')}>Start order</Link>
        </div>
      </section>

      <section style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em;')}>{doc.reqHeading}</h2>
          <p style={sx('font-size: 17px; color: #55555C; margin-top: 12px; max-width: 640px; text-wrap: pretty;')}>{doc.reqIntro}</p>
          <div style={sx('display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 32px;')}>
            {doc.requirements.map((r) => (
              <div key={r.title} style={sx('display: flex; gap: 14px; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 22px;')}>
                <span style={sx('font-size: 18px;')}>✓</span>
                <div><h3 style={sx('font-size: 16px; font-weight: 700;')}>{r.title}</h3><p style={sx('font-size: 15px; color: #55555C; margin-top: 6px; line-height: 1.5;')}>{r.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" style={sx('background: linear-gradient(180deg, #FBFBF9, #E9E7FB);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>Your {doc.short}, translated in 3 steps</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px;')}>
            {doc.steps.map((s) => (
              <div key={s.n} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; padding: 28px;')}>
                <div style={sx('width: 38px; height: 38px; border-radius: 10px; background: #F4F4F1; display: flex; align-items: center; justify-content: center; font-weight: 800; color: oklch(0.55 0.17 256);')}>{s.n}</div>
                <h3 style={sx('font-size: 19px; font-weight: 700; margin-top: 16px;')}>{s.title}</h3>
                <p style={sx('font-size: 15px; color: #55555C; margin-top: 8px; line-height: 1.5;')}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('background: #1E1B4B; color: #fff;')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em;')}>{doc.name} translation by language</h2>
          <p style={sx('font-size: 17px; color: rgba(255,255,255,0.6); margin-top: 12px;')}>Dedicated pages for the pairs we&apos;re asked for most.</p>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 32px;')}>
            {doc.combos.map((c) => (
              <Link key={c} href={`/documents/${slugify(c)}`} className="hv-langtile" style={sx('display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 11px; padding: 14px 16px; font-weight: 600; font-size: 14px;')}>{c} <span style={sx('opacity: 0.4;')}>→</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('max-width: 820px; margin: 0 auto; padding: 72px 32px;')}>
        <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>{doc.name} FAQ</h2>
        <div style={sx('margin-top: 36px; display: flex; flex-direction: column; gap: 12px;')}>
          {doc.faqs.map((f) => (
            <div key={f.q} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 24px;')}>
              <h3 style={sx('font-size: 17px; font-weight: 700;')}>{f.q}</h3>
              <p style={sx('font-size: 15px; color: #55555C; margin-top: 10px; line-height: 1.6; text-wrap: pretty;')}>{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 64px 32px;')}>
          <h2 style={sx('font-size: 24px; font-weight: 800; letter-spacing: -0.02em;')}>Related documents</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 24px;')}>
            {doc.related.map((rl) => (
              <Link key={rl.name} href={`/documents/${slugify(rl.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 16px 18px; font-weight: 600; font-size: 15px;')}><span>{rl.icon}</span> {rl.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section id="order" style={sx('max-width: 1120px; margin: 0 auto; padding: 80px 32px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 64px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 38px; font-weight: 800; letter-spacing: -0.03em; max-width: 560px; margin: 0 auto; text-wrap: balance;')}>Translate your {doc.short} today</h2>
          <p style={sx('font-size: 18px; color: rgba(255,255,255,0.65); margin-top: 16px;')}>{doc.turnaround} · {doc.price}/page · acceptance guaranteed.</p>
          <Link href="/order" className="hv-cream" style={sx('display: inline-block; margin-top: 28px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 16px 30px; border-radius: 12px;')}>Start your order →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
