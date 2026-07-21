import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ImageSlot from '@/components/ui/ImageSlot';
import HomeCapabilities from '@/components/home/HomeCapabilities';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

export const metadata = {
  title: 'Verbatim — Certified translations in 120+ languages',
  description:
    'Human translators, backed by AI review. USCIS-accepted certified translations delivered in 24 hours — transparent pricing, zero quote forms, guaranteed acceptance.',
};

const tiles = [
  { name: 'Español', glyph: 'ñ', tint: '#EEF1FB', fg: 'oklch(0.5 0.17 256)', pos: 'top: 0px; left: 0px;', delay: '0.15s', dur: '5.5s' },
  { name: '中文', glyph: '文', tint: '#FBF0EF', fg: 'oklch(0.5 0.16 20)', pos: 'top: 84px; left: 44px;', delay: '0.35s', dur: '6.2s' },
  { name: 'العربية', glyph: 'ع', tint: '#EFFBF3', fg: 'oklch(0.48 0.13 150)', pos: 'bottom: 130px; left: 30px;', delay: '0.5s', dur: '5.8s' },
  { name: 'Français', glyph: 'à', tint: '#F0EFFB', fg: 'oklch(0.5 0.16 290)', pos: 'bottom: 20px; left: 80px;', delay: '0.65s', dur: '6.6s' },
  { name: 'Русский', glyph: 'Я', tint: '#EFF6FB', fg: 'oklch(0.5 0.15 240)', pos: 'top: 0px; right: 0px;', delay: '0.25s', dur: '6.0s' },
  { name: '한국어', glyph: '한', tint: '#FBF0EF', fg: 'oklch(0.5 0.16 20)', pos: 'top: 84px; right: 44px;', delay: '0.45s', dur: '5.6s' },
  { name: 'हिन्दी', glyph: 'ह', tint: '#F0EFFB', fg: 'oklch(0.5 0.16 290)', pos: 'bottom: 130px; right: 30px;', delay: '0.6s', dur: '6.4s' },
  { name: 'Українська', glyph: 'Ї', tint: '#EFFBF3', fg: 'oklch(0.48 0.13 150)', pos: 'bottom: 20px; right: 80px;', delay: '0.75s', dur: '5.9s' },
];

const heroFaces = [
  { id: 'hero-face-1', src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&q=80', credit: 'Photo by Christina @ wocintechchat.com on Unsplash', creditHref: 'https://unsplash.com/@wocintechchat', ml: '0' },
  { id: 'hero-face-2', src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80', credit: 'Photo by Ben Parker on Unsplash', creditHref: 'https://unsplash.com/@brakou', ml: '-10px' },
  { id: 'hero-face-3', src: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80', credit: 'Photo by Brooke Cagle on Unsplash', creditHref: 'https://unsplash.com/@brookecagle', ml: '-10px' },
  { id: 'hero-face-4', src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&q=80', credit: 'Photo by Mike Von on Unsplash', creditHref: 'https://unsplash.com/@mike_von', ml: '-10px' },
];

const authorities = ['USCIS', 'WES', 'Universities', 'Immigration courts', 'Embassies', 'Law firms'];

const steps = [
  { icon: '📤', n: '1', title: 'Order Placed', desc: 'Upload your document and pay in minutes — no account needed.' },
  { icon: '🈺', n: '2', title: 'Professional Translation', desc: 'A native-speaker linguist translates every field precisely.' },
  { icon: '✍️', n: '3', title: 'Editing', desc: 'A second expert proofs and formats to match the original.' },
  { icon: '🔍', n: '4', title: 'Client Review', desc: 'You review the draft and request any changes, free.' },
  { icon: '✅', n: '5', title: 'Order Complete', desc: 'Download your certified translation, ready to submit.' },
];

const services = [
  { icon: '📜', tint: '#E7E5FB', title: 'Certified translation', body: 'Word-for-word certified translations accepted by USCIS and government agencies.' },
  { icon: '🖋️', tint: '#F6E7B8', title: 'Notarized translation', body: 'Certified translations with a notary seal for schools, courts, and licensing boards.' },
  { icon: '🛂', tint: '#D9E9FA', title: 'USCIS immigration', body: 'Purpose-built for green cards, visas, and citizenship applications.' },
  { icon: '⚖️', tint: '#F7D9CE', title: 'Legal translation', body: 'Contracts, filings, and evidence translated by legal-domain linguists.' },
  { icon: '🎓', tint: '#D5EEDD', title: 'Academic & diplomas', body: 'Transcripts and diplomas formatted for WES and university admissions.' },
  { icon: '🏥', tint: '#F6E1C9', title: 'Medical translation', body: 'Records and consent forms handled by certified medical translators.' },
];

const documents = [
  { icon: '📄', name: 'Birth certificate' }, { icon: '💍', name: 'Marriage certificate' },
  { icon: '🎓', name: 'Diploma & transcript' }, { icon: '🛂', name: 'Passport' },
  { icon: '📑', name: 'Divorce decree' }, { icon: '🕊️', name: 'Death certificate' },
  { icon: '🚔', name: 'Police clearance' }, { icon: '🏦', name: 'Bank statement' },
];

const languages = [
  'Spanish → English', 'French → English', 'Portuguese → English', 'Arabic → English',
  'Chinese → English', 'Russian → English', 'German → English', 'Hindi → English',
  'Korean → English', 'Vietnamese → English', 'Ukrainian → English', 'Farsi → English',
];

const plans = [
  { name: 'Certified', price: '$24.95', unit: '/page', tagline: 'For USCIS & official use', bg: '#fff', fg: '#1E1B4B', border: 'rgba(22,22,26,0.1)', btnBg: '#F4F4F1', btnFg: '#1E1B4B', cta: 'Get started', features: ['Certificate of accuracy', 'USCIS-accepted', '24-hour turnaround', 'Digital PDF delivery'], featured: false },
  { name: 'Notarized', price: '$34.95', unit: '/page', tagline: 'Certified + notary seal', bg: '#1E1B4B', fg: '#fff', border: 'rgba(255,255,255,0.15)', btnBg: '#fff', btnFg: '#1E1B4B', cta: 'Most popular', features: ['Everything in Certified', 'Notary public seal', 'Priority translator queue', 'Free minor revisions'], featured: true },
  { name: 'Business', price: 'Custom', unit: '', tagline: 'Volume & localization', bg: '#fff', fg: '#1E1B4B', border: 'rgba(22,22,26,0.1)', btnBg: '#F4F4F1', btnFg: '#1E1B4B', cta: 'Talk to sales', features: ['Dedicated account manager', 'API & bulk uploads', 'Localization & DTP', 'Custom SLAs'], featured: false },
];

const samples = [
  { slotId: 'sample-cert', title: 'Translation Certification', img: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=500&q=80', credit: 'Photo by Scott Graham on Unsplash', creditHref: 'https://unsplash.com/@homajob' },
  { slotId: 'sample-birth', title: 'Birth Certificate', img: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&q=80', credit: 'Photo by Kelly Sikkema on Unsplash', creditHref: 'https://unsplash.com/@kellysikkema' },
  { slotId: 'sample-transcript', title: 'Academic Transcript', img: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=500&q=80', credit: 'Photo by Nguyen Dang Hoang Nhu on Unsplash', creditHref: 'https://unsplash.com/@nguyendhn' },
  { slotId: 'sample-bank', title: 'Bank Statement', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&q=80', credit: 'Photo by Kelly Sikkema on Unsplash', creditHref: 'https://unsplash.com/@kellysikkema' },
];

const addons = [
  { icon: '🖋️', title: 'Notarization', price: '+$10', body: 'Notary seal on your certificate, valid in all 50 states.' },
  { icon: '⚡', title: 'Expedited', price: '+$19.95', body: 'Priority queue — delivery in as little as 12 hours.' },
  { icon: '📮', title: 'Physical copy', price: '+$24', body: 'Wet-ink original shipped overnight by courier.' },
  { icon: '🌐', title: 'Apostille', price: '+$89', body: 'Authenticated for international use under the Hague Convention.' },
];

const testimonials = [
  { quote: 'Uploaded my birth certificate at midnight, had the certified translation before lunch. USCIS accepted it with zero issues.', name: 'Ana Ríos', role: 'Green card applicant', slotId: 'tst-1', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80', credit: 'Photo by Christina @ wocintechchat.com on Unsplash', creditHref: 'https://unsplash.com/@wocintechchat' },
  { quote: 'The formatting matched my diploma exactly. WES processed my evaluation without a single follow-up.', name: 'David Okafor', role: 'Grad student', slotId: 'tst-2', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&q=80', credit: 'Photo by Ben Parker on Unsplash', creditHref: 'https://unsplash.com/@brakou' },
  { quote: 'We route all our clients here. Consistent quality, fast turnaround, and the certificates hold up in court.', name: 'Lena Whitmore', role: 'Immigration attorney', slotId: 'tst-3', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&q=80', credit: 'Photo by Christina @ wocintechchat.com on Unsplash', creditHref: 'https://unsplash.com/@wocintechchat' },
];

const resources = [
  { tag: 'GUIDE', title: 'What USCIS actually requires from a certified translation', slotId: 'res-1', img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80', credit: 'Photo by Kelly Sikkema on Unsplash', creditHref: 'https://unsplash.com/@kellysikkema' },
  { tag: 'CHECKLIST', title: 'Documents you need for a marriage-based green card', slotId: 'res-2', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80', credit: 'Photo by Cytonn Photography on Unsplash', creditHref: 'https://unsplash.com/@cytonn_photography' },
  { tag: 'EXPLAINER', title: 'Certified vs. notarized: which one do you need?', slotId: 'res-3', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80', credit: 'Photo by Kelly Sikkema on Unsplash', creditHref: 'https://unsplash.com/@kellysikkema' },
];

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

export default function HomePage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      {/* ANNOUNCEMENT BAR */}
      <div style={sx('background: oklch(0.94 0.03 256); color: #1E1B4B; text-align: center; font-size: 13.5px; font-weight: 600; padding: 9px 32px;')}>
        🎉 New: instant document upload with live pricing — <Link href="#order" style={sx('color: oklch(0.45 0.17 256); text-decoration: underline; text-underline-offset: 2px;')}>try it now →</Link>
      </div>

      <Navbar caret />

      {/* HERO */}
      <section style={sx('position: relative; max-width: 1280px; margin: 0 auto; padding: 88px 32px 80px; text-align: center; overflow: hidden;')}>
        <div style={sx('position: absolute; top: -120px; left: 50%; transform: translateX(-50%); width: 900px; height: 600px; z-index: 0; pointer-events: none; background: radial-gradient(ellipse 60% 55% at 50% 40%, oklch(0.9 0.06 256 / 0.65), transparent 70%), radial-gradient(ellipse 40% 40% at 25% 60%, oklch(0.9 0.07 300 / 0.4), transparent 70%), radial-gradient(ellipse 40% 40% at 78% 55%, oklch(0.92 0.06 200 / 0.45), transparent 70%);')}></div>

        {tiles.map((t) => (
          <div
            key={t.name}
            className="float-tile"
            style={sx(`position: absolute; ${t.pos} z-index: 1; display: flex; align-items: center; gap: 10px; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 15px; padding: 12px 15px; box-shadow: 0 14px 30px -14px rgba(22,22,26,0.22); animation: tileIn 0.5s ease ${t.delay} both, bob ${t.dur} ease-in-out ${t.delay} infinite;`)}
          >
            <span style={sx(`width: 34px; height: 34px; border-radius: 9px; background: ${t.tint}; display: flex; align-items: center; justify-content: center; font-size: 17px; font-weight: 700; color: ${t.fg};`)}>{t.glyph}</span>
            <span style={sx('font-size: 14px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap;')}>{t.name}</span>
          </div>
        ))}

        <div style={sx('position: relative; z-index: 2;')}>
          <div style={sx('display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 100px; background: #fff; border: 1px solid rgba(22,22,26,0.08); font-size: 13px; font-weight: 600; color: #45454C; box-shadow: 0 1px 2px rgba(22,22,26,0.04); animation: floatUp 0.5s ease both;')}>
            <span style={sx('width: 7px; height: 7px; border-radius: 50%; background: oklch(0.6 0.15 150);')}></span>
            Trusted for 1.2M+ certified translations
          </div>
          <h1 style={sx('font-size: 66px; line-height: 1.02; letter-spacing: -0.038em; font-weight: 800; margin: 26px auto 0; max-width: 820px; text-wrap: balance; animation: floatUp 0.6s ease 0.05s both;')}>
            Certified translations in <span style={sx(GRAD)}>120+ languages</span>
          </h1>
          <p style={sx('font-size: 20px; line-height: 1.5; color: #55555C; margin: 24px auto 0; max-width: 600px; text-wrap: pretty; animation: floatUp 0.6s ease 0.12s both;')}>
            Human translators, backed by AI review. USCIS-accepted and delivered in 24 hours — transparent pricing, zero quote forms, guaranteed acceptance.
          </p>
          <div style={sx('display: flex; gap: 14px; justify-content: center; margin-top: 32px; flex-wrap: wrap; animation: floatUp 0.6s ease 0.18s both;')}>
            <Link href="#order" className="hv-primary" style={sx('font-size: 16px; font-weight: 600; color: #fff; background: #1E1B4B; padding: 15px 26px; border-radius: 11px; box-shadow: 0 4px 14px rgba(22,22,26,0.18);')}>Start your order — $24.95/page</Link>
            <Link href="#pricing" className="hv-outline" style={sx('font-size: 16px; font-weight: 600; color: #1E1B4B; background: #fff; padding: 15px 26px; border-radius: 11px; border: 1px solid rgba(22,22,26,0.12);')}>See pricing</Link>
          </div>
          <div style={sx('display: inline-flex; align-items: center; gap: 14px; margin-top: 30px; padding: 8px; animation: floatUp 0.6s ease 0.24s both;')}>
            <div style={sx('display: flex;')}>
              {heroFaces.map((f) => (
                <ImageSlot key={f.id} shape="circle" src={f.src} credit={f.credit} creditHref={f.creditHref} sizes="36px" style={{ width: '36px', height: '36px', border: '2.5px solid #FBFBF9', marginLeft: f.ml }} />
              ))}
            </div>
            <div style={sx('text-align: left;')}>
              <div style={sx('color: oklch(0.72 0.13 70); font-size: 14px;')}>★★★★★</div>
              <div style={sx('font-size: 13px; font-weight: 600; color: #55555C;')}>Trusted by 50,000+ clients · 4.9 on Trustpilot</div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section style={sx('border-top: 1px solid rgba(22,22,26,0.06); border-bottom: 1px solid rgba(22,22,26,0.06); background: #fff;')}>
        <div style={sx('max-width: 1200px; margin: 0 auto; padding: 28px 32px; display: flex; align-items: center; gap: 40px; flex-wrap: wrap; justify-content: center;')}>
          <span style={sx('font-size: 13px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: #9A9A96;')}>Trusted by teams at</span>
          {authorities.map((a) => (
            <span key={a} style={sx('font-size: 18px; font-weight: 800; color: #B4B4AF; letter-spacing: -0.02em;')}>{a}</span>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={sx('background: linear-gradient(180deg, #E9E7FB, #FBFBF9); border-top: 1px solid rgba(30,27,75,0.06);')}>
        <div style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
          <div style={sx('text-align: center; margin-bottom: 24px;')}>
            <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>How it works</p>
            <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>Our translation process</h2>
            <p style={sx('font-size: 18px; color: #55555C; margin: 14px auto 0; max-width: 560px; text-wrap: pretty;')}>We make certified translation as simple as possible — streamlined specifically for documents of this nature.</p>
          </div>
          <div style={sx('position: relative; margin-top: 20px;')}>
            <div style={sx('position: absolute; top: 46px; left: 10%; right: 10%; height: 2px; background: repeating-linear-gradient(90deg, rgba(30,27,75,0.18), rgba(30,27,75,0.18) 6px, transparent 6px, transparent 13px); z-index: 0;')}></div>
            <div style={sx('display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; position: relative; z-index: 1;')}>
              {steps.map((s) => (
                <div key={s.n} style={sx('text-align: center;')}>
                  <div style={sx('position: relative; width: 88px; height: 88px; margin: 0 auto;')}>
                    <div style={sx('width: 88px; height: 88px; border-radius: 22px; background: #fff; border: 1.5px solid rgba(30,27,75,0.1); box-shadow: 0 14px 30px -16px rgba(30,27,75,0.3); display: flex; align-items: center; justify-content: center; font-size: 34px;')}>{s.icon}</div>
                    <span style={sx('position: absolute; top: -8px; right: -8px; width: 26px; height: 26px; border-radius: 50%; background: #1E1B4B; color: #fff; font-size: 13px; font-weight: 800; display: flex; align-items: center; justify-content: center; border: 2.5px solid #F3F0FC;')}>{s.n}</span>
                  </div>
                  <h3 style={sx('font-size: 16px; font-weight: 700; letter-spacing: -0.01em; color: #1E1B4B; margin-top: 18px; text-wrap: balance;')}>{s.title}</h3>
                  <p style={sx('font-size: 13.5px; line-height: 1.5; color: #55555C; margin-top: 6px; text-wrap: pretty;')}>{s.desc}</p>
                </div>
              ))}
            </div>
            <div style={sx('display: flex; justify-content: center; margin-top: 32px;')}>
              <span style={sx('display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; color: oklch(0.55 0.14 70); background: #fff; border: 1px solid oklch(0.85 0.09 75); border-radius: 100px; padding: 8px 16px;')}>♻️ UNLIMITED REVISIONS AT EVERY STAGE</span>
            </div>
          </div>
          <div style={sx('text-align: center; margin-top: 24px;')}>
            <Link href="#order" className="link" style={sx('display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 16px;')}>
              Learn more about how it works <span style={sx('display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid currentColor; font-size: 12px;')}>→</span>
            </Link>
          </div>
        </div>
      </section>

      <HomeCapabilities />

      {/* SERVICES */}
      <section id="services" style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
          <div style={sx('display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 48px; flex-wrap: wrap;')}>
            <div>
              <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>Services</p>
              <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>Translation for every requirement</h2>
            </div>
            <Link href="/services" className="link" style={sx('font-weight: 600; font-size: 16px;')}>View all services →</Link>
          </div>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;')}>
            {services.map((sv) => (
              <Link key={sv.title} href={`/services/${slugify(sv.title)}`} className="hv-card" style={sx('display: block; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; padding: 28px; transition: all 0.18s ease;')}>
                <div style={sx(`width: 44px; height: 44px; border-radius: 11px; background: ${sv.tint}; display: flex; align-items: center; justify-content: center; font-size: 20px;`)}>{sv.icon}</div>
                <h3 style={sx('font-size: 19px; font-weight: 700; letter-spacing: -0.02em; margin-top: 18px;')}>{sv.title}</h3>
                <p style={sx('font-size: 15px; line-height: 1.5; color: #55555C; margin-top: 8px; text-wrap: pretty;')}>{sv.body}</p>
                <span className="link" style={sx('display: inline-block; font-weight: 600; font-size: 15px; margin-top: 14px;')}>Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #F6ECCF);')}>
        <div id="documents" style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
          <div style={sx('display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 48px; flex-wrap: wrap;')}>
            <div>
              <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>Documents</p>
              <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>We translate what you need certified</h2>
            </div>
            <Link href="/documents" className="link" style={sx('font-weight: 600; font-size: 16px;')}>All documents →</Link>
          </div>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;')}>
            {documents.map((d) => (
              <Link key={d.name} href={`/documents/${slugify(d.name)}`} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 12px; padding: 16px 18px; font-weight: 600; font-size: 15px;')}>
                <span style={sx('font-size: 18px;')}>{d.icon}</span> {d.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLES */}
      <section style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
        <div style={sx('display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 48px; flex-wrap: wrap;')}>
          <div>
            <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>Samples</p>
            <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>See exactly what you&apos;ll <span style={sx(GRAD)}>receive</span></h2>
          </div>
          <p style={sx('font-size: 16px; color: #55555C; max-width: 320px; text-wrap: pretty;')}>Real certified output — formatted to match your original, with a signed certificate of accuracy.</p>
        </div>
        <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px;')}>
          {samples.map((s) => (
            <div key={s.slotId} className="hv-card" style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; padding: 14px; transition: all 0.18s ease;')}>
              <div style={sx('border-radius: 10px; overflow: hidden; background: #EEF1FB; aspect-ratio: 3/4;')}>
                <ImageSlot shape="rect" src={s.img} credit={s.credit} creditHref={s.creditHref} sizes="(max-width: 820px) 45vw, 280px" />
              </div>
              <div style={sx('padding: 16px 8px 8px;')}>
                <h3 style={sx('font-size: 17px; font-weight: 700; letter-spacing: -0.01em;')}>{s.title}</h3>
                <p style={sx('font-size: 14px; color: #9A9A96; margin-top: 3px;')}>Sample</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LANGUAGES */}
      <section id="languages" style={sx('background: #1E1B4B; color: #fff;')}>
        <div style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
          <div style={sx('text-align: center; margin-bottom: 48px;')}>
            <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.72 0.13 256);')}>Languages</p>
            <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>120+ languages, native-fluent translators</h2>
            <p style={sx('font-size: 18px; color: rgba(255,255,255,0.6); margin-top: 14px; max-width: 560px; margin-left: auto; margin-right: auto;')}>Popular pairs for immigration, legal, and academic use.</p>
          </div>
          <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px;')}>
            {languages.map((l) => (
              <Link key={l} href={`/languages/${slugify(l.split(' ')[0])}`} className="hv-langtile" style={sx('display: flex; align-items: center; justify-content: space-between; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 11px; padding: 15px 18px; font-weight: 600; font-size: 15px;')}>
                {l} <span style={sx('opacity: 0.4;')}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
        <div style={sx('text-align: center; margin-bottom: 56px;')}>
          <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>Pricing</p>
          <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>Simple, transparent, per page</h2>
          <p style={sx('font-size: 18px; color: #55555C; margin-top: 14px;')}>No hidden fees. No quote forms. One page = 250 words.</p>
        </div>
        <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 980px; margin: 0 auto;')}>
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
              <Link href="#order" style={sx(`display: block; text-align: center; margin-top: 24px; font-weight: 600; font-size: 15px; padding: 13px; border-radius: 10px; background: ${p.btnBg}; color: ${p.btnFg};`)}>{p.cta}</Link>
            </div>
          ))}
        </div>
        <div style={sx('max-width: 980px; margin: 40px auto 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px;')}>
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

      {/* TESTIMONIALS */}
      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #DCEEE3); border-top: 1px solid rgba(30,27,75,0.06);')}>
        <div style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
          <div style={sx('text-align: center; margin-bottom: 48px;')}>
            <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800;')}>Loved by immigrants, students &amp; attorneys</h2>
          </div>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;')}>
            {testimonials.map((t) => (
              <div key={t.slotId} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; padding: 28px;')}>
                <div style={sx('color: oklch(0.72 0.13 70); font-size: 15px;')}>★★★★★</div>
                <p style={sx('font-size: 16px; line-height: 1.55; margin-top: 14px; text-wrap: pretty;')}>{t.quote}</p>
                <div style={sx('display: flex; align-items: center; gap: 12px; margin-top: 20px;')}>
                  <div style={sx('width: 38px; height: 38px;')}><ImageSlot shape="circle" src={t.img} credit={t.credit} creditHref={t.creditHref} sizes="38px" /></div>
                  <div>
                    <div style={sx('font-weight: 700; font-size: 15px;')}>{t.name}</div>
                    <div style={sx('font-size: 13px; color: #55555C;')}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESOURCES */}
      <section id="resources" style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
        <div style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
          <div style={sx('display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; margin-bottom: 48px; flex-wrap: wrap;')}>
            <div>
              <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>Resources</p>
              <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px;')}>Guides that answer your questions</h2>
            </div>
            <Link href="/resources" className="link" style={sx('font-weight: 600; font-size: 16px;')}>Visit resource center →</Link>
          </div>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;')}>
            {resources.map((r) => (
              <Link key={r.slotId} href="/resources" className="hv-border" style={sx('display: block; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; overflow: hidden; background: #fff;')}>
                <div style={sx('height: 150px;')}><ImageSlot shape="rect" src={r.img} credit={r.credit} creditHref={r.creditHref} sizes="(max-width: 820px) 100vw, 380px" /></div>
                <div style={sx('padding: 22px;')}>
                  <span style={sx('font-size: 13px; font-weight: 700; color: oklch(0.55 0.17 256);')}>{r.tag}</span>
                  <h3 style={sx('font-size: 18px; font-weight: 700; letter-spacing: -0.02em; margin-top: 8px; text-wrap: pretty;')}>{r.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="order" style={sx('max-width: 1200px; margin: 0 auto; padding: 96px 32px;')}>
        <div style={sx('background: #1E1B4B; border-radius: 24px; padding: 72px 48px; text-align: center; color: #fff;')}>
          <h2 style={sx('font-size: 44px; line-height: 1.08; letter-spacing: -0.03em; font-weight: 800; text-wrap: balance; max-width: 640px; margin: 0 auto;')}>Get your certified translation today</h2>
          <p style={sx('font-size: 19px; color: rgba(255,255,255,0.65); margin-top: 18px;')}>Upload, pay, and receive — most orders back within 24 hours.</p>
          <Link href="/order" className="hv-cream" style={sx('display: inline-block; margin-top: 30px; font-size: 16px; font-weight: 700; color: #1E1B4B; background: #fff; padding: 16px 30px; border-radius: 12px;')}>Start your order →</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
