import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ImageSlot from '@/components/ui/ImageSlot';
import { sx } from '@/lib/sx';

export const metadata = {
  title: 'Resources — translation & immigration guides',
  description:
    'Plain-English guides to USCIS translation requirements, marriage-based green cards, WES evaluations, apostilles, and avoiding RFEs.',
};

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const topics = ['All', 'Immigration', 'USCIS', 'Academic / WES', 'Legal', 'Notarization', 'Apostille'];

const articles = [
  { tag: 'CHECKLIST', title: 'Documents you need for a marriage-based green card', read: '6 min read', slotId: 'art-1', img: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80', credit: 'Photo by Cytonn Photography on Unsplash', creditHref: 'https://unsplash.com/@cytonn_photography' },
  { tag: 'EXPLAINER', title: 'Certified vs. notarized translation: which do you need?', read: '4 min read', slotId: 'art-2', img: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80', credit: 'Photo by Kelly Sikkema on Unsplash', creditHref: 'https://unsplash.com/@kellysikkema' },
  { tag: 'GUIDE', title: 'How WES evaluates foreign transcripts (and what to submit)', read: '8 min read', slotId: 'art-3', img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80', credit: 'Photo by Vasily Koloda on Unsplash', creditHref: 'https://unsplash.com/@napr0tiv' },
  { tag: 'IMMIGRATION', title: 'Avoiding an RFE: the 5 most common translation mistakes', read: '5 min read', slotId: 'art-4', img: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?w=600&q=80', credit: 'Photo by Nadine Shaabana on Unsplash', creditHref: 'https://unsplash.com/@nadineshaabana' },
  { tag: 'APOSTILLE', title: 'What an apostille is and when you actually need one', read: '5 min read', slotId: 'art-5', img: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&q=80', credit: 'Photo by Cytonn Photography on Unsplash', creditHref: 'https://unsplash.com/@cytonn_photography' },
  { tag: 'ACADEMIC', title: 'Translating a diploma for U.S. university admissions', read: '6 min read', slotId: 'art-6', img: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80', credit: 'Photo by Vasily Koloda on Unsplash', creditHref: 'https://unsplash.com/@napr0tiv' },
];

export default function ResourcesPage() {
  return (
    <div style={sx('min-height: 100vh; width: 100%;')}>
      <Navbar active="resources" />

      <div style={sx('max-width: 1120px; margin: 0 auto; padding: 20px 32px 0; font-size: 13px; color: #9A9A96; display: flex; gap: 8px;')}>
        <Link href="/" style={sx('font-weight: 500;')}>Home</Link><span>/</span><span style={sx('color: #1E1B4B; font-weight: 600;')}>Resources</span>
      </div>

      <section style={sx('max-width: 900px; margin: 0 auto; padding: 40px 32px 8px; text-align: center;')}>
        <h1 style={sx('font-size: 52px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>Guides for getting your documents <span style={sx(GRAD)}>accepted</span></h1>
        <p style={sx('font-size: 20px; line-height: 1.5; color: #55555C; margin: 20px auto 0; max-width: 620px; text-wrap: pretty;')}>Plain-English answers to the immigration, academic, and legal translation questions people actually ask.</p>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 40px 32px 24px;')}>
        <Link href="/resources" className="hv-border" style={sx('display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: center; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 20px; overflow: hidden;')}>
          <div style={sx('padding: 48px;')}>
            <span style={sx('font-size: 13px; font-weight: 700; color: oklch(0.55 0.17 256);')}>FEATURED GUIDE</span>
            <h2 style={sx('font-size: 32px; font-weight: 800; letter-spacing: -0.03em; margin-top: 12px; text-wrap: balance;')}>The complete guide to USCIS translation requirements</h2>
            <p style={sx('font-size: 16px; color: #55555C; margin-top: 14px; line-height: 1.55;')}>Exactly what a certified translation must include, the mistakes that trigger RFEs, and how to submit correctly the first time.</p>
            <span className="link" style={sx('display: inline-block; font-weight: 600; font-size: 15px; margin-top: 18px;')}>Read the guide →</span>
          </div>
          <div style={sx('height: 320px;')}>
            <ImageSlot shape="rect" src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80" credit="Photo by Kelly Sikkema on Unsplash" creditHref="https://unsplash.com/@kellysikkema" sizes="(max-width: 820px) 100vw, 520px" />
          </div>
        </Link>
      </section>

      <section style={sx('max-width: 1120px; margin: 0 auto; padding: 8px 32px 24px;')}>
        <div style={sx('display: flex; gap: 10px; flex-wrap: wrap;')}>
          {topics.map((t) => (
            <span key={t} className="hv-border-strong" style={sx('font-size: 14px; font-weight: 600; color: #45454C; background: #fff; border: 1px solid rgba(22,22,26,0.1); padding: 8px 16px; border-radius: 100px;')}>{t}</span>
          ))}
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #E9E7FB);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 24px 32px 80px;')}>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;')}>
            {articles.map((a) => (
              <Link key={a.slotId} href="/resources" className="hv-lift" style={sx('display: block; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 16px; overflow: hidden;')}>
                <div style={sx('height: 150px;')}>
                  <ImageSlot shape="rect" src={a.img} credit={a.credit} creditHref={a.creditHref} sizes="(max-width: 820px) 100vw, 360px" />
                </div>
                <div style={sx('padding: 22px;')}>
                  <span style={sx('font-size: 13px; font-weight: 700; color: oklch(0.55 0.17 256);')}>{a.tag}</span>
                  <h3 style={sx('font-size: 18px; font-weight: 700; letter-spacing: -0.02em; margin-top: 8px; text-wrap: pretty;')}>{a.title}</h3>
                  <p style={sx('font-size: 14px; color: #9A9A96; margin-top: 10px;')}>{a.read}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
