import { sx } from '@/lib/sx';

export default function FooterSimple({ children }) {
  return (
    <footer style={sx('background: #fff; border-top: 1px solid rgba(22,22,26,0.06); padding: 32px; text-align: center; font-size: 13px; color: #9A9A96;')}>
      © 2026 Verbatim Translations, Inc.{children}
    </footer>
  );
}
