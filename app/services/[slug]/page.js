import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const sv = {
  name: 'Certified Translation',
  icon: '📜', tint: '#E7E5FB', badge: 'Most requested service',
  h1a: 'Certified translation,', h1b: 'accepted everywhere',
  price: '$24.95/page', priceNote: '1 page = up to 250 words',
  cta: 'Start certified order — $24.95/page',
  turnaround: '24-hour turnaround',
  intro: 'A word-for-word certified translation with a signed certificate of accuracy — accepted by USCIS, universities, courts, and government agencies worldwide.',
  quoteLines: [
    { k: 'Certified translation', v: '$24.95/page' },
    { k: 'Notarization', v: '+$10' },
    { k: 'Expedited (12h)', v: '+$19.95' },
  ],
  included: [
    { icon: '📝', title: 'Certificate of accuracy', body: 'A signed statement attesting the translation is complete and accurate, on company letterhead.' },
    { icon: '🈺', title: 'Native human translator', body: 'Completed by a professional native speaker — never machine-only translation.' },
    { icon: '🧾', title: 'Exact formatting', body: 'Layout mirrors your original so officials can compare fields side by side.' },
    { icon: '♻️', title: 'Free revisions', body: 'We revise until it is accepted — quality-rejection means a free fix or refund.' },
    { icon: '⚡', title: '24-hour delivery', body: 'Most single-page documents are returned within 24 hours.' },
    { icon: '🔒', title: 'Confidential & secure', body: 'Encrypted upload and storage; your documents are never shared.' },
  ],
  steps: [
    { n: '1', title: 'Upload your document', body: 'A clear photo or scan in any language — no account needed.' },
    { n: '2', title: 'We translate & certify', body: 'A native translator completes it and attaches the certificate of accuracy.' },
    { n: '3', title: 'Download your PDF', body: 'Receive your certified translation, ready to submit.' },
  ],
  docs: [
    { icon: '📄', name: 'Birth certificate' }, { icon: '💍', name: 'Marriage certificate' },
    { icon: '🎓', name: 'Diploma & transcript' }, { icon: '🛂', name: 'Passport' },
    { icon: '📑', name: 'Divorce decree' }, { icon: '🕊️', name: 'Death certificate' },
    { icon: '🚔', name: 'Police clearance' }, { icon: '🏦', name: 'Bank statement' },
  ],
  faqs: [
    { q: 'Is a certified translation the same as notarized?', a: 'No. Certified means the translator attests to accuracy — that is what USCIS requires. Notarization adds a notary seal verifying the signer\'s identity, which some schools and courts request. You can add notarization for $10.' },
    { q: 'Will USCIS accept your certified translations?', a: 'Yes. Every certified translation meets USCIS requirements and is backed by our full acceptance guarantee.' },
    { q: 'How long does it take?', a: 'Most single-page documents are delivered within 24 hours. Expedited 12-hour delivery is available for $19.95.' },
    { q: 'What counts as one page?', a: 'Pricing is by word count — one page is up to 250 words, regardless of physical layout. Most certificates are a single page.' },
  ],
  related: [
    { icon: '🖋️', name: 'Notarized' }, { icon: '🛂', name: 'USCIS immigration' },
    { icon: '⚖️', name: 'Legal' }, { icon: '🎓', name: 'Academic' },
  ],
};

export const metadata = {
  title: `${sv.name} — certified & USCIS-accepted`,
  description: sv.intro,
};

export function generateStaticParams() {
  return [
    'certified', 'certified-translation', 'notarized', 'notarized-translation', 'uscis',
    'uscis-immigration', 'legal', 'legal-translation', 'academic-credential', 'academic-diplomas',
    'business-localization', 'medical-translation', 'immigration', 'academic', 'financial', 'medical',
  ].map((slug) => ({ slug }));
}

export default function ServiceDetailPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="services" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span>
        <Link href="/services" style={sx('font-weight: 500;')}>Services</Link><span>/</span>
        <span style={sx('color: #1E1B4B; font-weight: 600;')}>{sv.name}</span>
      </div>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 32px 32px 56px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 56px; align-items: start;')}>
        <div>
          <span style={sx(`display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; border-radius: 100px; background: ${sv.tint}; font-size: 13px; font-weight: 600; color: #1E1B4B;`)}>{sv.icon} {sv.badge}</span>
          <h1 style={sx('font-size: 48px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; margin-top: 20px; text-wrap: balance;')}>{sv.h1a} <span style={sx(GRAD)}>{sv.h1b}</span></h1>
          <p style={sx('font-size: 19px; line-height: 1.55; color: #55555C; margin-top: 18px; text-wrap: pretty;')}>{sv.intro}</p>
          <div style={sx('display: flex; gap: 14px; margin-top: 28px; flex-wrap: wrap;')}>
            <Link href="#order" className="hv-primary" style={sx('font-size: 16px; font-weight: 600; color: #fff; background: #1E1B4B; padding: 15px 26px; border-radius: 11px; box-shadow: 0 4px 14px rgba(30,27,75,0.2);')}>{sv.cta}</Link>
            <Link href="/pricing" className="hv-outline" style={sx('font-size: 16px; font-weight: 600; background: #fff; padding: 15px 26px; border-radius: 11px; border: 1px solid rgba(22,22,26,0.12);')}>See pricing</Link>
          </div>
          <div style={sx('display: flex; gap: 24px; margin-top: 26px; flex-wrap: wrap; font-size: 14px; font-weight: 500; color: #55555C;')}>
            <span>✓ {sv.turnaround}</span><span>✓ USCIS-accepted</span><span>✓ Certified human translators</span>
          </div>
        </div>
        <div style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.1); border-radius: 18px; padding: 28px; box-shadow: 0 20px 50px -24px rgba(30,27,75,0.25); position: sticky; top: 96px;')}>
          <div style={sx('display: flex; align-items: baseline; justify-content: space-between;')}>
            <h3 style={sx('font-size: 17px; font-weight: 700;')}>{sv.name}</h3>
            <span style={sx('font-size: 22px; font-weight: 800;')}>{sv.price}</span>
          </div>
          <p style={sx('font-size: 13px; color: #9A9A96; margin-top: 2px;')}>{sv.priceNote}</p>
          <div style={sx('border-radius: 12px; border: 2px dashed rgba(22,22,26,0.14); background: #FBFBF9; padding: 26px; text-align: center; margin-top: 18px;')}>
            <div style={sx('font-size: 26px;')}>⬆️</div>
            <p style={sx('font-size: 14px; font-weight: 600; margin-top: 8px;')}>Drop your document here</p>
            <p style={sx('font-size: 12px; color: #9A9A96; margin-top: 4px;')}>JPG, PNG or PDF · any language</p>
          </div>
          <div style={sx('margin-top: 18px; display: flex; flex-direction: column; gap: 10px;')}>
            {sv.quoteLines.map((q) => (
              <div key={q.k} style={sx('display: flex; justify-content: space-between; font-size: 14px;')}><span style={sx('color: #55555C;')}>{q.k}</span><span style={sx('font-weight: 700;')}>{q.v}</span></div>
            ))}
          </div>
          <Link href="/order" className="hv-primary" style={sx('display: block; text-align: center; margin-top: 20px; font-weight: 600; font-size: 15px; padding: 14px; border-radius: 11px; background: #1E1B4B; color: #fff;')}>Start order</Link>
        </div>
      </section>

      <section style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em;')}>What&apos;s included with {sv.name}</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 32px;')}>
            {sv.included.map((i) => (
              <div key={i.title} style={sx('border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 24px;')}>
                <div style={sx('font-size: 22px;')}>{i.icon}</div>
                <h3 style={sx('font-size: 17px; font-weight: 700; margin-top: 12px;')}>{i.title}</h3>
                <p style={sx('font-size: 14px; color: #55555C; margin-top: 6px; line-height: 1.5;')}>{i.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #E9E7FB);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>How {sv.name} works</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px;')}>
            {sv.steps.map((s) => (
              <div key={s.n} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; padding: 28px;')}>
                <div style={sx('width: 38px; height: 38px; border-radius: 10px; background: #F4F4F1; display: flex; align-items: center; justify-content: center; font-weight: 800; color: oklch(0.55 0.17 256);')}>{s.n}</div>
                <h3 style={sx('font-size: 19px; font-weight: 700; margin-top: 16px;')}>{s.title}</h3>
                <p style={sx('font-size: 15px; color: #55555C; margin-top: 8px; line-height: 1.5;')}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
        <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em;')}>Common documents for {sv.name}</h2>
        <p style={sx('font-size: 17px; color: #55555C; margin-top: 12px; max-width: 620px;')}>Each has its own dedicated page with exact requirements.</p>
        <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 28px;')}>
          {sv.docs.map((d) => (
            <Link key={d.name} href={`/documents/${slugify(d.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 16px 18px; font-weight: 600; font-size: 15px;')}><span style={sx('font-size: 18px;')}>{d.icon}</span> {d.name}</Link>
          ))}
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #D5EEDD); border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 820px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>{sv.name} FAQ</h2>
          <div style={sx('margin-top: 36px; display: flex; flex-direction: column; gap: 12px;')}>
            {sv.faqs.map((f) => (
              <div key={f.q} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 24px;')}>
                <h3 style={sx('font-size: 17px; font-weight: 700;')}>{f.q}</h3>
                <p style={sx('font-size: 15px; color: #55555C; margin-top: 10px; line-height: 1.6; text-wrap: pretty;')}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('background: #fff;')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 64px 32px;')}>
          <h2 style={sx('font-size: 24px; font-weight: 800; letter-spacing: -0.02em;')}>Related services</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 24px;')}>
            {sv.related.map((rl) => (
              <Link key={rl.name} href={`/services/${slugify(rl.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 16px 18px; font-weight: 600; font-size: 15px;')}><span style={sx('font-size: 18px;')}>{rl.icon}</span> {rl.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section id="order" style={sx('max-width: 1120px; margin: 0 auto; padding: 80px 32px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 64px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 38px; font-weight: 800; letter-spacing: -0.03em; max-width: 560px; margin: 0 auto; text-wrap: balance;')}>Get started with {sv.name}</h2>
          <p style={sx('font-size: 18px; color: rgba(255,255,255,0.65); margin-top: 16px;')}>{sv.turnaround} · {sv.price} · acceptance guaranteed.</p>
          <Link href="/order" className="hv-cream" style={sx('display: inline-block; margin-top: 28px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 16px 30px; border-radius: 12px;')}>Start your order →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
