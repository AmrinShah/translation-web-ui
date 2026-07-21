'use client';

import { useState } from 'react';
import { sx } from '@/lib/sx';

const CAP_DATA = [
  { tab: 'Upload', icon: '📤', tint: '#E7E5FB', title: 'Upload any document in seconds', body: 'Drag and drop a photo, scan, or PDF in any language. No account needed to get started.', points: ['Any language, any format', 'Phone photos work fine', 'Bank-grade encryption'], mockLabel: 'upload.verbatim', rows: [ { k: 'birth-certificate.jpg', v: 'Ready', col: 'oklch(0.5 0.15 150)' }, { k: 'Detected language', v: 'Spanish', col: '#1E1B4B' }, { k: 'Pages', v: '1', col: '#1E1B4B' }, { k: 'Est. words', v: '180', col: '#1E1B4B' } ] },
  { tab: 'Instant pricing', icon: '🏷️', tint: '#F6E7B8', title: 'See your exact price before you pay', body: 'Transparent per-page pricing appears the moment you upload — no quote forms, no waiting.', points: ['$24.95 per page, flat', 'Optional add-ons priced upfront', 'No hidden fees ever'], mockLabel: 'quote.verbatim', rows: [ { k: 'Certified translation', v: '$24.95', col: '#1E1B4B' }, { k: 'Notarization', v: '+$10.00', col: '#1E1B4B' }, { k: 'Expedited (12h)', v: '+$19.95', col: '#1E1B4B' }, { k: 'Total', v: '$54.90', col: 'oklch(0.5 0.17 256)' } ] },
  { tab: 'Human translation', icon: '🈺', tint: '#D5EEDD', title: 'Native translators, AI-reviewed', body: 'A professional native speaker translates your document, then AI review catches formatting and consistency issues.', points: ['Native-speaker translators', 'Domain-matched experts', 'AI consistency review'], mockLabel: 'workspace.verbatim', rows: [ { k: 'Translator', v: 'M. Rivera', col: '#1E1B4B' }, { k: 'Specialty', v: 'Immigration', col: '#1E1B4B' }, { k: 'Status', v: 'In review', col: 'oklch(0.55 0.14 75)' }, { k: 'ETA', v: '4 hours', col: '#1E1B4B' } ] },
  { tab: 'Certified delivery', icon: '✅', tint: '#F7D9CE', title: 'Certified and delivered, guaranteed', body: 'Receive a signed certificate of accuracy on letterhead — USCIS-accepted, or your money back.', points: ['Signed certificate of accuracy', 'USCIS-accepted format', '100% acceptance guarantee'], mockLabel: 'delivery.verbatim', rows: [ { k: 'birth-certificate_EN.pdf', v: 'Delivered', col: 'oklch(0.5 0.15 150)' }, { k: 'Certificate of accuracy', v: 'Included', col: '#1E1B4B' }, { k: 'Turnaround', v: '19h 40m', col: '#1E1B4B' }, { k: 'Guarantee', v: 'Active', col: 'oklch(0.5 0.17 256)' } ] },
];

export default function HomeCapabilities() {
  const [tab, setTab] = useState(0);
  const activeCap = CAP_DATA[tab];

  return (
    <section style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06);')}>
      <div style={sx('max-width: 1100px; margin: 0 auto; padding: 96px 32px;')}>
        <div style={sx('text-align: center; margin-bottom: 40px;')}>
          <p style={sx('font-size: 14px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>One seamless flow</p>
          <h2 style={sx('font-size: 40px; line-height: 1.1; letter-spacing: -0.03em; font-weight: 800; margin-top: 12px; text-wrap: balance;')}>Everything you need for approval, in one place</h2>
        </div>

        <div style={sx('display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin-bottom: 36px;')}>
          {CAP_DATA.map((c, i) => {
            const activeTab = i === tab;
            const chipBg = activeTab ? '#1E1B4B' : '#fff';
            const chipFg = activeTab ? '#fff' : '#45454C';
            const borderCol = activeTab ? '#1E1B4B' : 'rgba(22,22,26,0.12)';
            return (
              <button
                key={c.tab}
                onClick={() => setTab(i)}
                style={sx(`font-family: inherit; cursor: pointer; font-size: 15px; font-weight: 600; padding: 11px 20px; border-radius: 100px; border: 1px solid ${borderCol}; background: ${chipBg}; color: ${chipFg}; transition: all 0.18s ease;`)}
              >
                {c.tab}
              </button>
            );
          })}
        </div>

        <div style={sx(`background: ${activeCap.tint}; border-radius: 24px; padding: 56px; display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; min-height: 380px;`)}>
          <div>
            <span style={sx('display: inline-flex; align-items: center; justify-content: center; width: 52px; height: 52px; border-radius: 13px; background: #fff; font-size: 24px; box-shadow: 0 8px 20px -10px rgba(22,22,26,0.25);')}>{activeCap.icon}</span>
            <h3 style={sx('font-size: 28px; font-weight: 800; letter-spacing: -0.025em; margin-top: 22px; text-wrap: balance;')}>{activeCap.title}</h3>
            <p style={sx('font-size: 17px; line-height: 1.6; color: #45454C; margin-top: 14px; text-wrap: pretty;')}>{activeCap.body}</p>
            <div style={sx('display: flex; flex-direction: column; gap: 12px; margin-top: 24px;')}>
              {activeCap.points.map((p) => (
                <div key={p} style={sx('display: flex; gap: 10px; font-size: 15px; font-weight: 500;')}>
                  <span style={sx('color: oklch(0.5 0.17 256);')}>✓</span>
                  {p}
                </div>
              ))}
            </div>
          </div>
          <div style={sx('background: #fff; border-radius: 18px; padding: 28px; box-shadow: 0 24px 50px -24px rgba(22,22,26,0.28); min-height: 260px;')}>
            <div style={sx('display: flex; align-items: center; gap: 8px; padding-bottom: 16px; border-bottom: 1px solid rgba(22,22,26,0.07);')}>
              <span style={sx('width: 10px; height: 10px; border-radius: 50%; background: #F4B4B4;')}></span>
              <span style={sx('width: 10px; height: 10px; border-radius: 50%; background: #F4E0B4;')}></span>
              <span style={sx('width: 10px; height: 10px; border-radius: 50%; background: #BEE3C4;')}></span>
              <span style={sx('margin-left: 8px; font-size: 13px; font-weight: 600; color: #9A9A96;')}>{activeCap.mockLabel}</span>
            </div>
            {activeCap.rows.map((r) => (
              <div key={r.k} style={sx('display: flex; align-items: center; justify-content: space-between; padding: 14px 0; border-bottom: 1px solid rgba(22,22,26,0.05);')}>
                <span style={sx('font-size: 14px; font-weight: 600; color: #1E1B4B;')}>{r.k}</span>
                <span style={sx(`font-size: 14px; font-weight: 700; color: ${r.col};`)}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
