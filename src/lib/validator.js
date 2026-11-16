import { buildDocument } from './buildDocument';

// Walidator renderuje kod ucznia w ukrytym, odizolowanym iframe
// (sandbox bez allow-scripts => skrypty ucznia się NIE wykonują),
// a następnie uruchamia testy na prawdziwym DOM i obliczonych stylach.

function mountFrame(html, css, width = 1024, height = 768) {
  const iframe = document.createElement('iframe');
  iframe.setAttribute('sandbox', 'allow-same-origin');
  iframe.setAttribute('aria-hidden', 'true');
  iframe.tabIndex = -1;
  iframe.style.cssText = `position:fixed;left:-20000px;top:0;width:${width}px;height:${height}px;border:0;visibility:hidden;pointer-events:none;`;
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument;
  doc.open();
  doc.write(buildDocument(html, css, { preview: false }));
  doc.close();
  // Wymuszamy przeliczenie układu – inaczej jednostki vw/vh liczyłyby się od domyślnego rozmiaru ramki
  void doc.documentElement.offsetWidth;
  return iframe;
}

const stripComments = (s) => String(s).replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');

function makeContext(iframe, html, css) {
  const doc = iframe.contentDocument;
  const win = iframe.contentWindow;

  const $ = (sel) => doc.querySelector(sel);
  const $$ = (sel) => Array.from(doc.querySelectorAll(sel));
  const el = (x) => (typeof x === 'string' ? $(x) : x);
  const style = (x, prop) => {
    const e = el(x);
    return e ? win.getComputedStyle(e)[prop] : '';
  };
  const px = (x, prop) => parseFloat(style(x, prop)) || 0;
  const text = (x) => (el(x)?.textContent || '').replace(/\s+/g, ' ').trim();

  const rules = () => {
    const out = [];
    const walk = (list) => {
      for (const r of Array.from(list || [])) {
        if (r.cssRules && !r.selectorText) walk(r.cssRules);
        else if (r.selectorText) out.push(r);
      }
    };
    for (const sheet of Array.from(doc.styleSheets)) {
      if (sheet.ownerNode?.hasAttribute?.('data-wda-base')) continue;
      try {
        walk(sheet.cssRules);
      } catch {
        /* zewnętrzny arkusz – pomijamy */
      }
    }
    return out;
  };

  const mediaRules = () => {
    const out = [];
    const walk = (list) => {
      for (const r of Array.from(list || [])) {
        if (r.media && r.cssRules) {
          out.push(r);
          walk(r.cssRules);
        } else if (r.cssRules && !r.selectorText) walk(r.cssRules);
      }
    };
    for (const sheet of Array.from(doc.styleSheets)) {
      try {
        walk(sheet.cssRules);
      } catch {
        /* pomijamy */
      }
    }
    return out;
  };

  // Czy istnieje reguła, której selektor pasuje do wzorca i deklaruje daną właściwość
  const hasDecl = (selRe, prop) =>
    rules().some((r) => selRe.test(r.selectorText) && (prop ? r.style.getPropertyValue(prop) !== '' : true));

  const isTransparent = (v) => !v || v === 'transparent' || /rgba\([^)]*,\s*0\)$/.test(v);
  const isWhite = (v) => /^rgb\(255,\s*255,\s*255\)$/.test(v) || /^rgba\(255,\s*255,\s*255,\s*1\)$/.test(v);
  const isBlack = (v) => /^rgb\(0,\s*0,\s*0\)$/.test(v);

  // Styl pseudoelementu, np. pseudo('.nowe', '::after', 'content')
  const pseudo = (x, pseudoEl, prop) => {
    const e = el(x);
    return e ? win.getComputedStyle(e, pseudoEl)[prop] : '';
  };

  // Nazwy zdefiniowanych animacji @keyframes
  const keyframes = () => {
    const out = [];
    const walk = (list) => {
      for (const r of Array.from(list || [])) {
        if (r.type === 7 || (r.name && r.cssRules && !r.media && !r.selectorText)) out.push(r.name);
        else if (r.media && r.cssRules) walk(r.cssRules);
      }
    };
    for (const sheet of Array.from(doc.styleSheets)) {
      try {
        walk(sheet.cssRules);
      } catch {
        /* pomijamy */
      }
    }
    return out;
  };

  // Surowe wartości deklaracji wprost z tekstu CSS (np. by sprawdzić, czy użyto rem, var(), clamp())
  const rawCssText = stripComments(css);
  const rawBlocks = () => {
    const out = [];
    const re = /([^{}]+)\{([^{}]*)\}/g;
    let m;
    while ((m = re.exec(rawCssText))) out.push({ sel: m[1].trim(), body: m[2] });
    return out;
  };
  const rawDecl = (selRe, prop) =>
    rawBlocks()
      .filter((b) => selRe.test(b.sel))
      .flatMap((b) => {
        const r = new RegExp(`(?:^|;|\\s)${prop.replace(/-/g, '\\-')}\\s*:\\s*([^;]+)`, 'gi');
        const vals = [];
        let mm;
        while ((mm = r.exec(b.body))) vals.push(mm[1].trim());
        return vals;
      });

  // Reguły, których selektor pasuje do wzorca (np. /:hover/)
  const rulesMatching = (selRe) => rules().filter((r) => selRe.test(r.selectorText));

  // Czy znaczniki są poprawnie zagnieżdżone i zamknięte (analiza surowego kodu)
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const wellFormed = () => {
    const src = stripComments(html)
      .replace(/<!doctype[^>]*>/i, '')
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
    const re = /<\/?([a-zA-Z][\w-]*)(?:\s[^>]*)?\/?>/g;
    const stack = [];
    let m;
    while ((m = re.exec(src))) {
      const tag = m[1].toLowerCase();
      const closing = m[0][1] === '/';
      if (VOID.has(tag) || m[0].endsWith('/>')) continue;
      if (!closing) stack.push(tag);
      else if (stack.pop() !== tag) return false;
    }
    return stack.length === 0;
  };

  // Liczba kolumn/wierszy w obliczonym grid-template-*
  const tracks = (x, prop = 'gridTemplateColumns') => {
    const v = style(x, prop);
    if (!v || v === 'none') return 0;
    return v.replace(/\[[^\]]*\]/g, '').trim().split(/\s+/).filter(Boolean).length;
  };

  // Jasność koloru 0–1 (do sprawdzania motywów ciemnych/jasnych)
  const luminance = (v) => {
    const m = String(v).match(/rgba?\(([^)]+)\)/);
    if (!m) return 1;
    const [r, g, b] = m[1].split(',').map((n) => parseFloat(n) / 255);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  // Uruchamia funkcję na tym samym kodzie wyrenderowanym w innej szerokości okna (np. telefon)
  const atWidth = (w, fn) => {
    const f = mountFrame(html, css, w, 800);
    try {
      return fn(makeContext(f, html, css));
    } finally {
      f.remove();
    }
  };

  return {
    doc,
    win,
    html,
    css,
    rawHtml: stripComments(html),
    rawCss: stripComments(css),
    $,
    $$,
    style,
    px,
    text,
    rules,
    mediaRules,
    hasDecl,
    isTransparent,
    isWhite,
    isBlack,
    atWidth,
    pseudo,
    keyframes,
    rawDecl,
    rulesMatching,
    wellFormed,
    tracks,
    luminance,
  };
}

export function runChecks(checks, html, css) {
  const iframe = mountFrame(html, css);
  try {
    const ctx = makeContext(iframe, html, css);
    return checks.map((c) => {
      let ok = false;
      try {
        ok = !!c.test(ctx);
      } catch {
        ok = false;
      }
      return { label: c.label, ok };
    });
  } finally {
    iframe.remove();
  }
}
