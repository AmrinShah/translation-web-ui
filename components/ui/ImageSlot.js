import Image from 'next/image';
import { sx } from '@/lib/sx';

const UNSPLASH_HOME = 'https://unsplash.com/?utm_source=claude_design&utm_medium=referral';

// Append the Unsplash referral params required by their API guidelines.
function withReferral(href) {
  try {
    const u = new URL(href);
    if (!/(^|\.)unsplash\.com$/.test(u.hostname.replace(/\.$/, ''))) return href;
    if (!u.searchParams.has('utm_source')) u.searchParams.set('utm_source', 'claude_design');
    if (!u.searchParams.has('utm_medium')) u.searchParams.set('utm_medium', 'referral');
    return u.toString();
  } catch {
    return href;
  }
}

function radiusFor(shape, radius) {
  if (shape === 'circle') return '50%';
  if (shape === 'pill') return '9999px';
  if (shape === 'rounded') return `${radius}px`;
  return '0';
}

// Static render of the original <image-slot> web component: it shows the src
// image (object-fit: cover) filling its sized container, with the Unsplash
// credit overlay pinned bottom-left. The drag-and-drop authoring behavior of
// the original was editor-only tooling and is not part of the shipped site.
export default function ImageSlot({
  src,
  credit,
  creditHref,
  shape = 'rounded',
  radius = 12,
  alt = '',
  sizes = '(max-width: 820px) 100vw, 500px',
  style = {},
}) {
  const wrapperStyle = {
    position: 'relative',
    display: 'block',
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    background: 'rgba(0,0,0,0.04)',
    borderRadius: radiusFor(shape, radius),
    ...style,
  };

  const creditMatch = credit && /^Photo by (.+) on Unsplash$/.exec(credit);

  return (
    <span style={wrapperStyle}>
      {src && (
        <Image src={src} alt={alt} fill sizes={sizes} style={{ objectFit: 'cover' }} />
      )}
      {src && credit && (
        <span style={sx('position:absolute;left:6px;bottom:6px;max-width:calc(100% - 12px);padding:3px 7px;border-radius:5px;background:rgba(0,0,0,0.55);color:#fff;font:10px/1.2 system-ui,-apple-system,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;backdrop-filter:blur(6px);')}>
          {creditMatch ? (
            <>
              {'Photo by '}
              <a href={creditHref ? withReferral(creditHref) : UNSPLASH_HOME} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                {creditMatch[1]}
              </a>
              {' on '}
              <a href={UNSPLASH_HOME} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                Unsplash
              </a>
            </>
          ) : (
            <a href={creditHref ? withReferral(creditHref) : '#'} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
              {credit}
            </a>
          )}
        </span>
      )}
    </span>
  );
}
