// sx() converts a plain CSS declaration string into a React style object.
//
// The original site was authored entirely with inline CSS strings. To keep
// the migrated UI pixel-for-pixel identical, every element's styling is kept
// verbatim as its original string and converted here, rather than hand-
// rewritten into camelCase objects (which is error-prone at this volume).
// Values are left as strings, which React accepts for any style property.

function toCamel(prop) {
  const trimmed = prop.trim();
  const vendor = trimmed.startsWith('-');
  const parts = trimmed.replace(/^-/, '').split('-');
  return parts
    .map((p, i) => (i === 0 && !vendor ? p : p.charAt(0).toUpperCase() + p.slice(1)))
    .join('');
}

export function sx(css) {
  const out = {};
  if (!css) return out;
  for (const decl of css.split(';')) {
    const idx = decl.indexOf(':');
    if (idx === -1) continue;
    const prop = decl.slice(0, idx).trim();
    const value = decl.slice(idx + 1).trim();
    if (!prop || !value) continue;
    out[toCamel(prop)] = value;
  }
  return out;
}
