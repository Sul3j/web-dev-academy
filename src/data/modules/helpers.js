// Wspólne funkcje pomocnicze dla testów zadań.

const BAD_ALTS = /^(obrazek|zdjęcie|zdjecie|image|img|foto|picture|grafika|obraz)\s*\d*$/i;

export const goodAlt = (img) => {
  const alt = (img?.getAttribute('alt') || '').trim();
  return alt.length >= 5 && !BAD_ALTS.test(alt);
};

// a występuje w dokumencie przed b
export const before = (a, b) => !!(a && b && a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

// Wszystkie elementy w jednym rzędzie
export const sameRow = (c, sel) => {
  const els = c.$$(sel);
  if (els.length < 2) return false;
  const top = els[0].getBoundingClientRect().top;
  return els.every((e) => Math.abs(e.getBoundingClientRect().top - top) < 2);
};

// Elementy ułożone jeden pod drugim
export const stacked = (c, sel) => {
  const els = c.$$(sel).map((e) => e.getBoundingClientRect());
  return els.length >= 2 && els.every((r, i) => i === 0 || r.top >= els[i - 1].bottom - 1);
};

// padding/border/margin ≥ min ze wszystkich stron
export const allSides = (c, sel, prop, min) =>
  ['Top', 'Right', 'Bottom', 'Left'].every((s) => c.px(sel, `${prop}${s}${prop === 'border' ? 'Width' : ''}`) >= min);

// Czy pole formularza ma powiązaną etykietę <label>
export const hasLabel = (c, input) => {
  if (!input) return false;
  if (input.closest('label')) return true;
  return !!(input.id && c.doc.querySelector(`label[for="${input.id}"]`));
};

// Regex selektora dopasowujący nazwę znacznika jako całe słowo, np. sel('p')
export const sel = (name) => new RegExp(`(^|[\\s,>+~])${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[\\s,:.\\[>+~])`, 'i');

export const parseTime = (v) =>
  String(v)
    .split(',')
    .map((t) => (t.trim().endsWith('ms') ? parseFloat(t) / 1000 : parseFloat(t)))
    .reduce((a, b) => Math.max(a, b || 0), 0);
