import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import FooterSimple from '@/components/layout/FooterSimple';
import ImageSlot from '@/components/ui/ImageSlot';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'About Verbatim',
  description:
    'We started Verbatim after watching friends get immigration paperwork rejected over sloppy translations. Certified documents should not be a gamble.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const NAV_RIGHT = [
  { label: 'Contact', href: '/contact' },
  { label: 'Order now', href: '/order', primary: true },
];

const stats = [
  { n: '1.2M+', label: 'Documents translated' },
  { n: '120+', label: 'Languages covered' },
  { n: '99.6%', label: 'Acceptance rate' },
  { n: '4.9★', label: '12,400 reviews' },
];

const values = [
  { icon: '🎯', tint: '#E7E5FB', title: 'Accuracy first', body: 'Every document is translated by a native-speaking professional and reviewed before it reaches you.' },
  { icon: '⏱️', tint: '#F6E7B8', title: 'Respect for your time', body: "Clear pricing, no quote forms, and most orders back within 24 hours. Immigration deadlines don't wait." },
  { icon: '🔒', tint: '#D5EEDD', title: 'Privacy by default', body: 'Your documents are encrypted, access-controlled, and never shared. Confidentiality is not an add-on.' },
];

export default function AboutPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar right={NAV_RIGHT} />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>About</span>
      </div>

      <section style={sx('max-width: 820px; margin: 0 auto; padding: 48px 32px 16px; text-align: center;')}>
        <h1 style={sx('font-size: 52px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>Translation people can <span style={sx(GRAD)}>actually trust</span></h1>
        <p style={sx('font-size: 20px; color: #55555C; margin: 20px auto 0; max-width: 620px; text-wrap: pretty;')}>We started Verbatim after watching friends get their immigration paperwork rejected over sloppy translations. Certified documents shouldn&apos;t be a gamble.</p>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 40px 32px;')}>
        <div style={sx('border-radius: 20px; overflow: hidden; height: 380px; background: #EEF1FB;')}>
          <ImageSlot shape="rect" src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" credit="Photo by Annie Spratt on Unsplash" creditHref="https://unsplash.com/@anniespratt" sizes="(max-width: 1120px) 100vw, 1056px" />
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #E9E7FB);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px;')}>
            {stats.map((s) => (
              <div key={s.label} style={sx('text-align: center;')}>
                <div style={sx('font-size: 44px; font-weight: 800; letter-spacing: -0.03em;')}>{s.n}</div>
                <div style={sx('font-size: 15px; color: #55555C; margin-top: 4px;')}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 72px 32px;')}>
        <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; text-align: center;')}>What we stand for</h2>
        <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px;')}>
          {values.map((v) => (
            <div key={v.title} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; padding: 28px;')}>
              <div style={sx(`width: 44px; height: 44px; border-radius: 11px; background: ${v.tint}; display: flex; align-items: center; justify-content: center; font-size: 20px;`)}>{v.icon}</div>
              <h3 style={sx('font-size: 19px; font-weight: 700; margin-top: 18px;')}>{v.title}</h3>
              <p style={sx('font-size: 15px; color: #55555C; margin-top: 8px; line-height: 1.55; text-wrap: pretty;')}>{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 0 32px 80px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 60px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 34px; font-weight: 800; letter-spacing: -0.03em; text-wrap: balance;')}>Ready to get started?</h2>
          <p style={sx('font-size: 18px; color: rgba(255,255,255,0.65); margin-top: 14px;')}>Certified translation, delivered in 24 hours.</p>
          <Link href="/order" className="hv-cream" style={sx('display: inline-block; margin-top: 26px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 15px 28px; border-radius: 12px;')}>Start your order →</Link>
        </div>
      </section>

      <FooterSimple />
    </div>
  );
}
