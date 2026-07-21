'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sx } from '@/lib/sx';
import { slugify } from '@/lib/slug';

const GRAD = 'background: linear-gradient(100deg, oklch(0.55 0.19 265), oklch(0.62 0.18 322)); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;';

const popular = [
  { flag: '🇪🇸', name: 'Spanish', note: 'Most requested for USCIS' },
  { flag: '🇫🇷', name: 'French', note: 'Immigration & academic' },
  { flag: '🇧🇷', name: 'Portuguese', note: 'Brazil & Portugal' },
  { flag: '🇨🇳', name: 'Chinese', note: 'Simplified & Traditional' },
  { flag: '🇸🇦', name: 'Arabic', note: 'MSA & regional dialects' },
  { flag: '🇺🇦', name: 'Ukrainian', note: 'Immigration & asylum' },
];

const all = [
  'Amharic', 'Bengali', 'Bulgarian', 'Croatian', 'Czech', 'Danish', 'Dutch', 'Farsi',
  'Filipino', 'German', 'Greek', 'Gujarati', 'Hebrew', 'Hindi', 'Hungarian', 'Italian',
  'Japanese', 'Korean', 'Polish', 'Punjabi', 'Romanian', 'Russian', 'Serbian', 'Somali',
  'Swahili', 'Swedish', 'Tamil', 'Thai', 'Turkish', 'Urdu', 'Vietnamese', 'Yoruba',
];

export default function LanguagesBrowser() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const popularVisible = q ? popular.filter((p) => p.name.toLowerCase().includes(q)) : popular;
  const allVisible = q ? all.filter((l) => l.toLowerCase().includes(q)) : all;

  return (
    <>
      <section style={sx('max-width: 900px; margin: 0 auto; padding: 40px 32px 8px; text-align: center;')}>
        <h1 style={sx('font-size: 52px; line-height: 1.05; letter-spacing: -0.035em; font-weight: 800; text-wrap: balance;')}><span style={sx(GRAD)}>120+ languages</span>, native-fluent translators</h1>
        <p style={sx('font-size: 20px; line-height: 1.5; color: #55555C; margin: 20px auto 0; max-width: 620px; text-wrap: pretty;')}>Every translation is completed by a professional who is a native speaker of your target language and expert in your document type.</p>
        <div style={sx('position: relative; max-width: 520px; margin: 28px auto 0;')}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a language — e.g. Spanish"
            style={sx('width: 100%; font-size: 16px; padding: 16px 18px; border-radius: 12px; border: 1px solid rgba(22,22,26,0.14); background: #fff; outline: none;')}
          />
        </div>
      </section>

      {popularVisible.length > 0 && (
        <section style={sx('max-width: 1120px; margin: 0 auto; padding: 40px 32px 16px;')}>
          <h2 style={sx('font-size: 22px; font-weight: 800; letter-spacing: -0.02em;')}>Most requested</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 22px;')}>
            {popularVisible.map((p) => (
              <Link key={p.name} href={`/languages/${slugify(p.name)}`} className="hv-lift" style={sx('display: flex; align-items: center; gap: 16px; background: #fff; border: 1px solid rgba(22,22,26,0.08); border-radius: 14px; padding: 20px 22px;')}>
                <span style={sx('font-size: 28px;')}>{p.flag}</span>
                <div>
                  <h3 style={sx('font-size: 17px; font-weight: 700;')}>{p.name}</h3>
                  <p style={sx('font-size: 13px; color: #55555C; margin-top: 2px;')}>{p.note}</p>
                </div>
                <span className="link" style={sx('margin-left: auto; font-size: 18px;')}>→</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section style={sx('background: linear-gradient(180deg, #FBFBF9, #F6ECCF);')}>
        <div style={sx('max-width: 1120px; margin: 0 auto; padding: 40px 32px 80px;')}>
          <h2 style={sx('font-size: 22px; font-weight: 800; letter-spacing: -0.02em;')}>All languages</h2>
          <div style={sx('display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin-top: 22px;')}>
            {allVisible.map((l) => (
              <Link key={l} href={`/languages/${slugify(l)}`} className="hv-alllang" style={sx('font-size: 15px; font-weight: 600; color: #45454C; background: #fff; border: 1px solid rgba(22,22,26,0.07); border-radius: 10px; padding: 13px 16px;')}>{l}</Link>
            ))}
          </div>
          {allVisible.length === 0 && popularVisible.length === 0 && (
            <p style={sx('margin-top: 24px; font-size: 16px; color: #9A9A96;')}>No languages match &ldquo;{query}&rdquo;. We cover rare pairs too — contact us.</p>
          )}
        </div>
      </section>
    </>
  );
}
