// Składa kod HTML i CSS ucznia w jeden kompletny dokument.
// Jeśli uczeń napisał pełny szkielet (<!DOCTYPE>, <html>), wstrzykujemy tylko CSS.

const PREVIEW_SCRIPT = `<script>
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a');
  if (!a) return;
  var href = a.getAttribute('href') || '';
  e.preventDefault();
  if (href.charAt(0) === '#') {
    var t = href.length > 1 && document.getElementById(decodeURIComponent(href.slice(1)));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (/^(https?:|mailto:|tel:)/i.test(a.href)) window.open(a.href, '_blank', 'noopener');
});
// Symulacja wysłania formularza – pokazujemy przesłane dane zamiast przechodzić na inną stronę
document.addEventListener('submit', function (e) {
  e.preventDefault();
  var lines = [];
  new FormData(e.target).forEach(function (v, k) {
    lines.push(k + ': ' + (v && typeof v === 'object' ? v.name : v));
  });
  var box = document.createElement('div');
  box.setAttribute('style', 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;background:#065f46;color:#fff;font:14px/1.5 system-ui,sans-serif;padding:12px 16px;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.25);white-space:pre-wrap');
  box.textContent = '\\u2705 Formularz wysłany (symulacja). Przesłane dane:\\n' + (lines.length ? lines.join('\\n') : '(brak pól z atrybutem name)');
  document.body.appendChild(box);
  setTimeout(function () { box.remove(); }, 5000);
});
<\/script>`;

const BASE_STYLE = `<style data-wda-base>html{-webkit-text-size-adjust:100%}</style>`;

export function isFullDocument(html) {
  return /<!doctype\s+html|<html[\s>]/i.test(html);
}

export function buildDocument(html = '', css = '', { preview = true } = {}) {
  const style = `${BASE_STYLE}<style>\n${css}\n</style>`;
  const script = preview ? PREVIEW_SCRIPT : '';

  if (isFullDocument(html)) {
    let out = html;
    if (/<\/head>/i.test(out)) {
      out = out.replace(/<\/head>/i, `${style}</head>`);
    } else if (/<body[^>]*>/i.test(out)) {
      out = out.replace(/<body[^>]*>/i, (m) => `${style}${m}`);
    } else {
      out = out + style;
    }
    if (/<\/body>/i.test(out)) out = out.replace(/<\/body>(?![\s\S]*<\/body>)/i, `${script}</body>`);
    else out = out + script;
    return out;
  }

  return `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${style}
</head>
<body>
${html}
${script}
</body>
</html>`;
}

// Plik do pobrania – czysty, bez skryptu podglądu, z CSS w <style>.
export function buildExportDocument(html, css, title = 'Moja strona') {
  if (isFullDocument(html)) {
    const styleTag = `  <style>\n${indent(css, 4)}\n  </style>\n`;
    if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, `${styleTag}</head>`);
    return html.replace(/<body[^>]*>/i, (m) => `<head>\n${styleTag}</head>\n${m}`);
  }
  return `<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
${indent(css, 4)}
  </style>
</head>
<body>
${indent(html, 2)}
</body>
</html>
`;
}

function indent(text, n) {
  const pad = ' '.repeat(n);
  return String(text)
    .split('\n')
    .map((l) => (l.trim() ? pad + l : l))
    .join('\n');
}

export function downloadFile(filename, content, type = 'text/html') {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
