import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'Pricing — one flat rate per page',
  description:
    'Transparent per-page pricing: certified from $24.95, notarized from $34.95, and custom business rates. One page = up to 250 words, no hidden fees.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const plans = [
  { name: 'Certified', href: '/order', price: '$24.95', unit: '/page', tagline: 'For USCIS & official use', bg: '#fff', fg: '#1E1B4B', border: 'rgba(22,22,26,0.1)', btnBg: '#F4F4F1', btnFg: '#1E1B4B', cta: 'Get started', features: ['Certificate of accuracy', 'USCIS-accepted', '24-hour turnaround', 'Digital PDF delivery', 'Free revisions'], featured: false },
  { name: 'Notarized', href: '/order', price: '$34.95', unit: '/page', tagline: 'Certified + notary seal', bg: '#1E1B4B', fg: '#fff', border: 'rgba(255,255,255,0.15)', btnBg: '#fff', btnFg: '#1E1B4B', cta: 'Most popular', features: ['Everything in Certified', 'Notary public seal', 'Valid in all 50 states', 'Priority translator queue', 'Free minor revisions'], featured: true },
  { name: 'Business', href: '/contact', price: 'Custom', unit: '', tagline: 'Volume & localization', bg: '#fff', fg: '#1E1B4B', border: 'rgba(22,22,26,0.1)', btnBg: '#F4F4F1', btnFg: '#1E1B4B', cta: 'Talk to sales', features: ['Dedicated account manager', 'API & bulk uploads', 'Localization & DTP', 'Net terms & invoicing', 'Custom SLAs'], featured: false },
];

const addons = [
  { icon: '🖋️', title: 'Notarization', price: '+$10', body: 'Notary seal on your certificate, valid in all 50 states.' },
  { icon: '⚡', title: 'Expedited', price: '+$19.95', body: 'Priority queue — delivery in as little as 12 hours.' },
  { icon: '📮', title: 'Physical copy', price: '+$24', body: 'Wet-ink original shipped overnight by courier.' },
  { icon: '🌐', title: 'Apostille', price: '+$89', body: 'Authenticated for international use under the Hague Convention.' },
];

const faqs = [
  { q: 'What counts as one page?', a: 'Pricing is by word count, not physical pages. One page is up to 250 words — most certificates and single-page documents count as one page regardless of layout.' },
  { q: 'Are there any hidden fees?', a: 'No. The per-page rate covers translation, formatting, and the certificate of accuracy. Add-ons like notarization are clearly optional and priced upfront.' },
  { q: 'Do you offer volume discounts?', a: 'Yes. Business and high-volume orders get custom per-page rates. Contact sales for a quote based on your monthly volume.' },
  { q: 'What if my translation is rejected?', a: "It won't be for quality reasons — but if any authority rejects it on those grounds, we revise it free or refund you in full." },
];

export default function PricingPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="pricing" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>Pricing</span>
      </div>

      <section style={sx('max-width: 900px; margin: 0 auto; padding: 40px 32px 8px; text-align: center;')}>
        <h1 style={sx('font-size: 52px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>One <span style={sx(GRAD)}>flat rate</span>. No surprises.</h1>
        <p style={sx('font-size: 20px; line-height: 1.5; color: #55555C; margin: 20px auto 0; max-width: 560px; text-wrap: pretty;')}>Pricing is per page — one page is up to 250 words. Add-ons only if you need them.</p>
      </section>

      <section style={sx('max-width: 1000px; margin: 0 auto; padding: 44px 32px;')}>
        <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;')}>
          {plans.map((p) => (
            <div key={p.name} style={sx(`background: ${p.bg}; color: ${p.fg}; border: 1px solid ${p.border}; border-radius: 18px; padding: 32px; position: relative;`)}>
              {p.featured && (
                <span style={sx('position: absolute; top: 20px; right: 20px; font-size: 12px; font-weight: 700; background: oklch(0.72 0.13 256); color: #1E1B4B; padding: 4px 10px; border-radius: 100px;')}>POPULAR</span>
              )}
              <h3 style={sx('font-size: 20px; font-weight: 700;')}>{p.name}</h3>
              <div style={sx('margin-top: 16px; display: flex; align-items: baseline; gap: 4px;')}>
                <span style={sx('font-size: 44px; font-weight: 800; letter-spacing: -0.03em;')}>{p.price}</span>
                <span style={sx('font-size: 15px; opacity: 0.6;')}>{p.unit}</span>
              </div>
              <p style={sx('font-size: 15px; opacity: 0.7; margin-top: 8px;')}>{p.tagline}</p>
              <div style={sx(`height: 1px; background: ${p.border}; margin: 24px 0;`)}></div>
              {p.features.map((f) => (
                <div key={f} style={sx('display: flex; gap: 10px; font-size: 15px; margin-bottom: 12px;')}><span>✓</span> {f}</div>
              ))}
              <Link href={p.href} style={sx(`display: block; text-align: center; margin-top: 24px; font-weight: 600; font-size: 15px; padding: 13px; border-radius: 10px; background: ${p.btnBg}; color: ${p.btnFg};`)}>{p.cta}</Link>
            </div>
          ))}
        </div>
      </section>

      <section style={sx('max-width: 1000px; margin: 0 auto; padding: 0 32px 32px;')}>
        <h2 style={sx('font-size: 22px; font-weight: 800; letter-spacing: -0.02em;')}>Optional add-ons</h2>
        <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 20px;')}>
          {addons.map((a) => (
            <div key={a.title} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 20px;')}>
              <div style={sx('font-size: 20px;')}>{a.icon}</div>
              <div style={sx('display: flex; align-items: baseline; justify-content: space-between; margin-top: 12px;')}>
                <h3 style={sx('font-size: 15px; font-weight: 700;')}>{a.title}</h3>
                <span style={sx('font-size: 14px; font-weight: 700; color: oklch(0.55 0.17 256);')}>{a.price}</span>
              </div>
              <p style={sx('font-size: 13px; color: #55555C; margin-top: 6px; line-height: 1.45;')}>{a.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #E9E7FB);')}>
        <div style={sx('max-width: 820px; margin: 0 auto; padding: 72px 32px;')}>
          <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>Pricing questions</h2>
          <div style={sx('margin-top: 36px; display: flex; flex-direction: column; gap: 12px;')}>
            {faqs.map((f) => (
              <div key={f.q} style={sx('border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 24px;')}>
                <h3 style={sx('font-size: 17px; font-weight: 700;')}>{f.q}</h3>
                <p style={sx('font-size: 15px; color: #55555C; margin-top: 10px; line-height: 1.6; text-wrap: pretty;')}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
