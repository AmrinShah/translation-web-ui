'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sx } from '@/lib/sx';

const ADDONS = [
  { key: 'notarization', icon: '🖋️', title: 'Notarization', body: 'notary seal, all 50 states', price: '+$10', amount: 10, label: 'Notarization' },
  { key: 'expedited', icon: '⚡', title: 'Expedited', body: '12-hour delivery', price: '+$19.95', amount: 19.95, label: 'Expedited (12h)' },
  { key: 'physical', icon: '📮', title: 'Physical copy', body: 'shipped overnight', price: '+$24', amount: 24, label: 'Physical copy' },
];

const FROM_LANGS = ['Spanish', 'French', 'Portuguese', 'Arabic', 'Chinese', 'Russian', 'German', 'Hindi', 'Korean', 'Vietnamese', 'Ukrainian', 'Farsi'];
const TO_LANGS = ['English', 'Spanish', 'French'];

const TRUST = ['USCIS acceptance guarantee', 'Certified human translators', 'Encrypted & confidential'];
const BASE = 24.95;
const money = (n) => `$${n.toFixed(2)}`;

const SELECT_WRAP = 'position: relative; margin-top: 6px;';
const SELECT = 'width: 100%; font-size: 15px; font-weight: 600; border: 1px solid rgba(22,22,26,0.14); border-radius: 10px; padding: 12px 14px; background: #fff; appearance: none; -webkit-appearance: none; -moz-appearance: none; outline: none;';
const CARET = 'position: absolute; right: 14px; top: 50%; transform: translateY(-50%); opacity: 0.4; pointer-events: none;';

export default function OrderClient() {
  const [selected, setSelected] = useState({ notarization: true, expedited: false, physical: false });
  const [from, setFrom] = useState('Spanish');
  const [to, setTo] = useState('English');

  const toggle = (key) => setSelected((s) => ({ ...s, [key]: !s[key] }));

  const chosen = ADDONS.filter((a) => selected[a.key]);
  const total = BASE + chosen.reduce((sum, a) => sum + a.amount, 0);
  const summary = [
    { k: 'Certified translation (1 pg)', v: money(BASE) },
    ...chosen.map((a) => ({ k: a.label, v: money(a.amount) })),
    { k: 'Delivery', v: selected.physical ? 'Overnight courier' : 'Digital PDF' },
  ];

  return (
    <section style={sx('max-width: 1080px; margin: 0 auto; padding: 24px 32px 80px; display: grid; grid-template-columns: 1.5fr 1fr; gap: 32px; align-items: start;')}>
      {/* LEFT: current step */}
      <div style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.1); border-radius: 18px; padding: 32px; box-shadow: 0 14px 40px -24px rgba(30,27,75,0.2);')}>
        <p style={sx('font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: oklch(0.55 0.17 256);')}>Step 1 of 3</p>
        <h2 style={sx('font-size: 24px; font-weight: 800; letter-spacing: -0.02em; margin-top: 8px;')}>Upload your documents</h2>
        <p style={sx('font-size: 15px; color: #55555C; margin-top: 8px; line-height: 1.5;')}>Add a clear photo, scan, or PDF. Any source language — no account needed.</p>

        <div className="hv-drop" style={sx('border-radius: 14px; border: 2px dashed rgba(22,22,26,0.18); background: #FBFBF9; padding: 48px 24px; text-align: center; margin-top: 20px;')}>
          <div style={sx('font-size: 40px;')}>⬆️</div>
          <p style={sx('font-size: 16px; font-weight: 700; margin-top: 12px;')}>Drag &amp; drop files here</p>
          <p style={sx('font-size: 13px; color: #9A9A96; margin-top: 4px;')}>or <span style={sx('color: oklch(0.55 0.17 256); font-weight: 600;')}>browse your device</span> · JPG, PNG, PDF up to 25MB</p>
        </div>

        <div style={sx('display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 20px;')}>
          <div>
            <label style={sx('font-size: 13px; font-weight: 600; color: #45454C;')}>Translate from</label>
            <div style={sx(SELECT_WRAP)}>
              <select value={from} onChange={(e) => setFrom(e.target.value)} style={sx(SELECT)}>
                {FROM_LANGS.map((l) => <option key={l}>{l}</option>)}
              </select>
              <span style={sx(CARET)}>▾</span>
            </div>
          </div>
          <div>
            <label style={sx('font-size: 13px; font-weight: 600; color: #45454C;')}>Translate to</label>
            <div style={sx(SELECT_WRAP)}>
              <select value={to} onChange={(e) => setTo(e.target.value)} style={sx(SELECT)}>
                {TO_LANGS.map((l) => <option key={l}>{l}</option>)}
              </select>
              <span style={sx(CARET)}>▾</span>
            </div>
          </div>
        </div>

        <div style={sx('margin-top: 24px;')}>
          <p style={sx('font-size: 13px; font-weight: 600; color: #45454C; margin-bottom: 10px;')}>Add-ons</p>
          {ADDONS.map((a) => {
            const on = selected[a.key];
            return (
              <label key={a.key} className="hv-border" style={sx('display: flex; align-items: center; gap: 12px; border: 1px solid rgba(22,22,26,0.1); border-radius: 12px; padding: 14px 16px; margin-bottom: 10px; cursor: pointer;')}>
                <input type="checkbox" checked={on} onChange={() => toggle(a.key)} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
                <span
                  aria-hidden="true"
                  style={sx(
                    'width: 20px; height: 20px; border-radius: 6px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: #fff; font-size: 13px;' +
                      (on ? 'background: oklch(0.55 0.17 256); border: 1.5px solid oklch(0.55 0.17 256);' : 'border: 1.5px solid rgba(22,22,26,0.25);')
                  )}
                >
                  {on ? '✓' : ''}
                </span>
                <span style={sx('font-size: 20px;')}>{a.icon}</span>
                <span style={sx('flex: 1;')}>
                  <span style={sx('font-size: 15px; font-weight: 700;')}>{a.title}</span>{' '}
                  <span style={sx('font-size: 13px; color: #55555C;')}>— {a.body}</span>
                </span>
                <span style={sx('font-size: 14px; font-weight: 700; color: oklch(0.55 0.17 256);')}>{a.price}</span>
              </label>
            );
          })}
        </div>

        <div style={sx('display: flex; justify-content: space-between; align-items: center; margin-top: 28px;')}>
          <Link href="/" style={sx('font-size: 15px; font-weight: 600; color: #55555C;')}>Cancel</Link>
          <Link href="#" className="hv-primary" style={sx('font-size: 15px; font-weight: 700; color: #fff; background: #1E1B4B; padding: 14px 28px; border-radius: 11px;')}>Continue to details →</Link>
        </div>
      </div>

      {/* RIGHT: order summary */}
      <div style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.1); border-radius: 18px; padding: 28px; position: sticky; top: 96px;')}>
        <h3 style={sx('font-size: 17px; font-weight: 700;')}>Order summary</h3>
        <div style={sx('margin-top: 18px; display: flex; flex-direction: column; gap: 12px;')}>
          {summary.map((s) => (
            <div key={s.k} style={sx('display: flex; justify-content: space-between; font-size: 14px;')}>
              <span style={sx('color: #55555C;')}>{s.k}</span>
              <span style={sx('font-weight: 700;')}>{s.v}</span>
            </div>
          ))}
        </div>
        <div style={sx('height: 1px; background: rgba(22,22,26,0.1); margin: 18px 0;')}></div>
        <div style={sx('display: flex; justify-content: space-between; align-items: baseline;')}>
          <span style={sx('font-size: 15px; font-weight: 700;')}>Estimated total</span>
          <span style={sx('font-size: 26px; font-weight: 800;')}>{money(total)}</span>
        </div>
        <p style={sx('font-size: 12px; color: #9A9A96; margin-top: 6px;')}>Final total confirmed after word count. 1 page = up to 250 words.</p>
        <div style={sx('margin-top: 20px; display: flex; flex-direction: column; gap: 10px;')}>
          {TRUST.map((t) => (
            <div key={t} style={sx('font-size: 13px; color: #45454C; display: flex; gap: 8px;')}>
              <span style={sx('color: oklch(0.6 0.15 150);')}>✓</span>{t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
