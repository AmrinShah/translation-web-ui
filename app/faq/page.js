import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import FooterSimple from '@/components/layout/FooterSimple';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'FAQ — certification, turnaround, pricing & acceptance',
  description:
    'Answers about certified vs. notarized translation, USCIS acceptance, turnaround, delivery, pricing, payment, languages, and document security.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const NAV_RIGHT = [
  { label: 'Contact', href: '/contact' },
  { label: 'Order now', href: '/order', primary: true },
];

const groups = [
  { title: 'Certification & acceptance', items: [
    { q: 'Will USCIS accept your certified translations?', a: 'Yes. Every certified translation includes a signed certificate of accuracy that meets USCIS requirements, and is backed by our full acceptance guarantee — if it is ever rejected for translation quality, we revise it free or refund you.' },
    { q: 'What is the difference between certified and notarized?', a: "Certified means the translator formally attests to the accuracy and completeness of the translation — this is what USCIS requires. Notarization adds a notary public seal verifying the signer's identity, which some universities and courts request. You can add notarization for $10." },
    { q: 'Is a certificate of accuracy included?', a: 'Always. Every certified order comes with a signed certificate of accuracy on company letterhead at no extra cost.' },
  ] },
  { title: 'Turnaround & delivery', items: [
    { q: 'How fast will I receive my translation?', a: 'Most single-page documents are delivered within 24 hours. Need it sooner? Expedited 12-hour delivery is available for $19.95.' },
    { q: 'How do I receive my translation?', a: 'You receive a digital PDF by email and in your account. A notarized wet-ink copy can be shipped overnight for an additional fee.' },
    { q: 'Do you offer physical hard copies?', a: 'Yes. Add a physical copy for $24 and we ship the original by overnight courier.' },
  ] },
  { title: 'Pricing & payment', items: [
    { q: 'How much does a certified translation cost?', a: 'Certified translation is $24.95 per page, where one page is up to 250 words. Most certificates and single-page documents count as one page.' },
    { q: 'Are there any hidden fees?', a: 'No. The per-page rate covers translation, formatting, and the certificate of accuracy. Add-ons like notarization and expedited delivery are optional and priced upfront.' },
    { q: 'What payment methods do you accept?', a: 'All major credit and debit cards, plus Apple Pay and Google Pay at checkout. Business accounts can request invoicing.' },
  ] },
  { title: 'Documents & languages', items: [
    { q: 'What languages do you translate?', a: 'Over 120 languages, each handled by a native-speaking professional. If you need a rare pair, contact us — our network covers regional and low-resource languages.' },
    { q: 'Do I need to send the original document?', a: 'No. A clear photo or scan is enough. We translate from the image, so you keep your original.' },
    { q: 'My document is confidential — is it secure?', a: 'Yes. Uploads are encrypted, access is restricted to the assigned translator, and files are never shared with third parties.' },
  ] },
];

export default function FAQPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar right={NAV_RIGHT} />

      <div style={sx('max-width: 820px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>FAQ</span>
      </div>

      <section style={sx('max-width: 820px; margin: 0 auto; padding: 40px 32px 8px; text-align: center;')}>
        <h1 style={sx('font-size: 48px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>Frequently asked <span style={sx(GRAD)}>questions</span></h1>
        <p style={sx('font-size: 19px; color: #55555C; margin: 18px auto 0; max-width: 560px; text-wrap: pretty;')}>Everything about certification, turnaround, pricing, and acceptance — answered.</p>
      </section>

      <section style={sx('max-width: 820px; margin: 0 auto; padding: 32px 32px 40px;')}>
        {groups.map((g) => (
          <div key={g.title}>
            <h2 style={sx('font-size: 15px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256); margin: 36px 0 14px;')}>{g.title}</h2>
            <div style={sx('display: flex; flex-direction: column; gap: 10px;')}>
              {g.items.map((f) => (
                <details key={f.q} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 4px 22px;')}>
                  <summary style={sx('display: flex; align-items: center; justify-content: space-between; gap: 16px; cursor: pointer; padding: 18px 0; font-size: 16px; font-weight: 700;')}>
                    {f.q}
                    <span className="faq-plus" style={sx('flex-shrink: 0; font-size: 20px; font-weight: 400; color: oklch(0.55 0.17 256); transition: transform 0.2s ease;')}>+</span>
                  </summary>
                  <p style={sx('font-size: 15px; color: #55555C; line-height: 1.6; padding: 0 0 18px; text-wrap: pretty;')}>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section style={sx('max-width: 820px; margin: 0 auto; padding: 8px 32px 80px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 20px; padding: 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 28px; font-weight: 800; letter-spacing: -0.02em;')}>Still have a question?</h2>
          <p style={sx('font-size: 16px; color: rgba(255,255,255,0.65); margin-top: 12px;')}>Our team replies in minutes, not days.</p>
          <Link href="/contact" className="hv-cream" style={sx('display: inline-block; margin-top: 22px; font-size: 15px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 14px 26px; border-radius: 11px;')}>Contact us →</Link>
        </div>
      </section>

      <FooterSimple />
    </div>
  );
}
