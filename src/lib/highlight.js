// Lekki highlighter HTML/CSS dla statycznych przykładów (kolory VS Code Dark+).

export const TOKEN_COLORS = {
  text: '#d4d4d4',
  punct: '#808080',
  tag: '#569cd6',
  attr: '#9cdcfe',
  string: '#ce9178',
  comment: '#6a9955',
  selector: '#d7ba7d',
  prop: '#9cdcfe',
  value: '#ce9178',
  number: '#b5cea8',
  at: '#c586c0',
  entity: '#569cd6',
};

function highlightHtml(code) {
  const out = [];
  const re = /(<!--[\s\S]*?-->)|(<!DOCTYPE[^>]*>)|(<\/?[a-zA-Z][^>]*>)|(&[a-z#0-9]+;)/gi;
  let last = 0;
  let m;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push({ t: 'text', v: code.slice(last, m.index) });
    if (m[1]) out.push({ t: 'comment', v: m[1] });
    else if (m[2]) out.push({ t: 'tag', v: m[2] });
    else if (m[4]) out.push({ t: 'entity', v: m[4] });
    else out.push(...tokenizeTag(m[3]));
    last = re.lastIndex;
  }
  if (last < code.length) out.push({ t: 'text', v: code.slice(last) });
  return out;
}

function tokenizeTag(tag) {
  const out = [];
  const head = tag.match(/^<\/?[a-zA-Z][\w-]*/)[0];
  const open = head.startsWith('</') ? '</' : '<';
  out.push({ t: 'punct', v: open });
  out.push({ t: 'tag', v: head.slice(open.length) });
  let rest = tag.slice(head.length);
  const end = rest.match(/\/?>$/)?.[0] || '';
  rest = rest.slice(0, rest.length - end.length);
  const re = /(\s+)|([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s"']+)?/g;
  let m;
  while ((m = re.exec(rest))) {
    if (m[1]) out.push({ t: 'text', v: m[1] });
    else {
      out.push({ t: 'attr', v: m[2] });
      if (m[3]) out.push({ t: 'punct', v: m[3] });
      if (m[4]) out.push({ t: 'string', v: m[4] });
    }
    if (m[0] === '') re.lastIndex++;
  }
  if (end) out.push({ t: 'punct', v: end });
  return out;
}

function highlightValue(v) {
  const out = [];
  const re = /(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|rem|em|%|vh|vw|s|deg|fr)?\b)|("[^"]*"|'[^']*')/g;
  let last = 0;
  let m;
  while ((m = re.exec(v))) {
    if (m.index > last) out.push({ t: 'value', v: v.slice(last, m.index) });
    out.push({ t: m[3] ? 'string' : 'number', v: m[0] });
    last = re.lastIndex;
  }
  if (last < v.length) out.push({ t: 'value', v: v.slice(last) });
  return out;
}

function highlightCss(code) {
  const out = [];
  const parts = code.split(/(\/\*[\s\S]*?\*\/|[{}])/);
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (!p) continue;
    if (p.startsWith('/*')) {
      out.push({ t: 'comment', v: p });
      continue;
    }
    if (p === '{' || p === '}') {
      out.push({ t: 'punct', v: p });
      continue;
    }
    // Co jest dalej: "{" => selektor, "}" => deklaracje
    let next = '';
    for (let j = i + 1; j < parts.length; j++) {
      if (parts[j] === '{' || parts[j] === '}') {
        next = parts[j];
        break;
      }
    }
    if (next === '{') {
      const at = p.match(/^(\s*)(@[\w-]+)([\s\S]*)$/);
      if (at) {
        out.push({ t: 'text', v: at[1] }, { t: 'at', v: at[2] }, ...highlightValue(at[3]));
      } else out.push({ t: 'selector', v: p });
    } else {
      const re = /([^:;]+)(:)([^;]*)(;?)/g;
      let last = 0;
      let m;
      while ((m = re.exec(p))) {
        if (m.index > last) out.push({ t: 'text', v: p.slice(last, m.index) });
        const lead = m[1].match(/^\s*/)[0];
        out.push({ t: 'text', v: lead }, { t: 'prop', v: m[1].slice(lead.length) }, { t: 'punct', v: m[2] }, ...highlightValue(m[3]));
        if (m[4]) out.push({ t: 'punct', v: m[4] });
        last = re.lastIndex;
      }
      if (last < p.length) out.push({ t: 'text', v: p.slice(last) });
    }
  }
  return out;
}

export function highlight(code, lang) {
  try {
    return lang === 'css' ? highlightCss(code) : highlightHtml(code);
  } catch {
    return [{ t: 'text', v: code }];
  }
}
