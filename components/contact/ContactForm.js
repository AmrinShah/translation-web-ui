'use client';

import { useState } from 'react';
import { sx } from '@/lib/sx';

const INPUT = 'width: 100%; margin-top: 6px; font-size: 15px; padding: 12px 14px; border-radius: 10px; border: 1px solid rgba(22,22,26,0.14); background: #FBFBF9; outline: none;';
const LABEL = 'font-size: 13px; font-weight: 600; color: #45454C;';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'General question', message: '' });
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} style={sx('background: #fff; border: 1px solid rgba(22,22,26,0.1); border-radius: 18px; padding: 32px; box-shadow: 0 14px 40px -24px rgba(30,27,75,0.2);')}>
      <h2 style={sx('font-size: 20px; font-weight: 800;')}>Send us a message</h2>
      <div style={sx('display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 20px;')}>
        <div>
          <label style={sx(LABEL)}>Name</label>
          <input value={form.name} onChange={update('name')} placeholder="Jane Doe" style={sx(INPUT)} />
        </div>
        <div>
          <label style={sx(LABEL)}>Email</label>
          <input type="email" value={form.email} onChange={update('email')} placeholder="jane@email.com" style={sx(INPUT)} />
        </div>
      </div>
      <div style={sx('margin-top: 14px;')}>
        <label style={sx(LABEL)}>Topic</label>
        <div style={sx('position: relative;')}>
          <select
            value={form.topic}
            onChange={update('topic')}
            style={sx(INPUT + 'font-weight: 500; appearance: none; -webkit-appearance: none; -moz-appearance: none;')}
          >
            <option>General question</option>
            <option>Order status</option>
            <option>Rush / deadline</option>
            <option>Bulk & business</option>
            <option>Billing</option>
          </select>
          <span style={sx('position: absolute; right: 16px; top: 50%; transform: translateY(-25%); opacity: 0.4; pointer-events: none;')}>▾</span>
        </div>
      </div>
      <div style={sx('margin-top: 14px;')}>
        <label style={sx(LABEL)}>Message</label>
        <textarea value={form.message} onChange={update('message')} placeholder="How can we help?" rows={5} style={sx(INPUT + 'resize: vertical;')} />
      </div>
      <button
        type="submit"
        className="hv-primary"
        style={sx('display: block; width: 100%; text-align: center; margin-top: 20px; font-size: 15px; font-weight: 700; color: #fff; background: #1E1B4B; padding: 14px; border-radius: 11px; border: none; cursor: pointer; font-family: inherit;')}
      >
        {sent ? 'Message sent ✓' : 'Send message'}
      </button>
      <p style={sx('font-size: 12px; color: #9A9A96; margin-top: 12px; text-align: center;')}>
        {sent ? "Thanks — we'll reply within one business day." : 'We reply to every message within one business day.'}
      </p>
    </form>
  );
}
