'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const groups = [
  { title: 'Vital records', note: 'Most requested for immigration', docs: [
    { icon: '📄', name: 'Birth certificate', desc: 'The #1 USCIS document.' },
    { icon: '💍', name: 'Marriage certificate', desc: 'For spousal green cards.' },
    { icon: '📑', name: 'Divorce decree', desc: 'Proof of legal status.' },
    { icon: '🕊️', name: 'Death certificate', desc: 'Estate & benefits.' },
  ] },
  { title: 'Immigration & legal', note: '', docs: [
    { icon: '🛂', name: 'Passport', desc: 'ID pages & stamps.' },
    { icon: '🛡️', name: 'Asylum documents', desc: 'Supporting evidence.' },
    { icon: '🚔', name: 'Police clearance', desc: 'Background checks.' },
    { icon: '📜', name: 'Adoption papers', desc: 'Court & agency records.' },
  ] },
  { title: 'Academic', note: 'WES-ready formatting', docs: [
    { icon: '🎓', name: 'Diploma', desc: 'Degrees & certificates.' },
    { icon: '📊', name: 'Academic transcript', desc: 'Course-by-course.' },
    { icon: '📝', name: 'College application', desc: 'Admissions packets.' },
    { icon: '🏅', name: 'Enrollment letter', desc: 'Proof of study.' },
  ] },
  { title: 'Financial & medical', note: '', docs: [
    { icon: '🏦', name: 'Bank statement', desc: 'Proof of funds.' },
    { icon: '📈', name: 'Financial statement', desc: 'Business & personal.' },
    { icon: '🏥', name: 'Medical records', desc: 'Certified & confidential.' },
    { icon: '💉', name: 'Vaccination record', desc: 'Travel & school.' },
  ] },
];

export default function DocumentsBrowser() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const visible = groups
    .map((g) => ({ ...g, docs: q ? g.docs.filter((d) => d.name.toLowerCase().includes(q)) : g.docs }))
    .filter((g) => g.docs.length > 0);

  return (
    <>
      <section style={sx('max-width: 900px; margin: 0 auto; padding: 40px 32px 24px; text-align: center;')}>
        <h1 style={sx('font-size: 52px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}>Certified translation for <span style={sx(GRAD)}>any document</span></h1>
        <p style={sx('font-size: 20px; line-height: 1.5; color: #55555C; margin: 20px auto 0; max-width: 640px; text-wrap: pretty;')}>Word-for-word, USCIS-accepted translations formatted to match your original — from $24.95/page, delivered in 24 hours.</p>
        <div style={sx('position: relative; max-width: 520px; margin: 28px auto 0;')}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a document — e.g. birth certificate"
            style={sx('width: 100%; font-size: 16px; padding: 16px 18px; border-radius: 12px; border: 1px solid rgba(22,22,26,0.14); background: #fff; outline: none;')}
          />
        </div>
      </section>

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #E9E7FB);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 32px 32px 80px;')}>
          {visible.map((g) => (
            <div key={g.title} style={sx('margin-top: 48px;')}>
              <div style={sx('display: flex; align-items: baseline; gap: 12px; border-bottom: 1px solid rgba(22,22,26,0.08); padding-bottom: 14px;')}>
                <h2 style={sx('font-size: 22px; font-weight: 800; letter-spacing: -0.02em;')}>{g.title}</h2>
                <span style={sx('font-size: 14px; color: #9A9A96;')}>{g.note}</span>
              </div>
              <div style={sx('display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-top: 22px;')}>
                {g.docs.map((d) => (
                  <Link key={d.name} href={`/documents/${slugify(d.name)}`} className="hv-lift" style={sx('display: block; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 20px;')}>
                    <div style={sx('font-size: 22px;')}>{d.icon}</div>
                    <h3 style={sx('font-size: 16px; font-weight: 700; margin-top: 12px; letter-spacing: -0.01em;')}>{d.name}</h3>
                    <p style={sx('font-size: 13px; color: #55555C; margin-top: 5px; line-height: 1.4;')}>{d.desc}</p>
                    <span className="link" style={sx('display: inline-block; font-size: 13px; font-weight: 600; margin-top: 10px;')}>From $24.95 →</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {visible.length === 0 && (
            <p style={sx('margin-top: 48px; font-size: 16px; color: #9A9A96; text-align: center;')}>No documents match &ldquo;{query}&rdquo;. We translate virtually any document — upload it for a quote.</p>
          )}
        </div>
      </section>
    </>
  );
}
