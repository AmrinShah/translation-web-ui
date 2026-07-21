import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import FooterSimple from '@/components/layout/FooterSimple';
import ContactForm from '@/components/contact/ContactForm';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'Contact us',
  description:
    'Questions about your document, a rush deadline, or a bulk order? Reach the Verbatim team by live chat, email, or phone — usually within minutes.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const NAV_RIGHT = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Order now', href: '/order', primary: true },
];

const channels = [
  { icon: '💬', tint: '#E7E5FB', title: 'Live chat', value: 'Mon–Fri, 8am–8pm ET · avg. reply under 5 min' },
  { icon: '✉️', tint: '#D5EEDD', title: 'Email', value: 'support@verbatim.example' },
  { icon: '📞', tint: '#F6E7B8', title: 'Phone', value: '+1 (800) 555-0142' },
];

export default function ContactPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar right={NAV_RIGHT} />

      <div style={sx('max-width: 1080px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>Contact</span>
      </div>

      <section style={sx('max-width: 1080px; margin: 0 auto; padding: 40px 32px 80px; display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: start;')}>
        <div>
          <h1 style={sx('font-size: 44px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>Talk to a <span style={sx(GRAD)}>real person</span></h1>
          <p style={sx('font-size: 18px; color: #55555C; margin-top: 16px; line-height: 1.55; text-wrap: pretty;')}>Questions about your document, a rush deadline, or a bulk order? We usually reply within minutes during business hours.</p>
          <div style={sx('margin-top: 32px; display: flex; flex-direction: column; gap: 18px;')}>
            {channels.map((c) => (
              <div key={c.title} style={sx('display: flex; gap: 14px; align-items: flex-start;')}>
                <div style={sx(`width: 42px; height: 42px; border-radius: 11px; background: ${c.tint}; display: flex; align-items: center; justify-content: center; font-size: 19px; flex-shrink: 0;`)}>{c.icon}</div>
                <div>
                  <h3 style={sx('font-size: 16px; font-weight: 700;')}>{c.title}</h3>
                  <p style={sx('font-size: 15px; color: #55555C; margin-top: 2px;')}>{c.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={sx('margin-top: 32px; padding: 20px; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px;')}>
            <p style={sx('font-size: 14px; font-weight: 700;')}>Looking for a quick answer?</p>
            <p style={sx('font-size: 14px; color: #55555C; margin-top: 4px;')}>Most questions are covered in our <Link href="/faq" className="link" style={sx('font-weight: 600;')}>FAQ →</Link></p>
          </div>
        </div>

        <ContactForm />
      </section>

      <FooterSimple />
    </div>
  );
}
