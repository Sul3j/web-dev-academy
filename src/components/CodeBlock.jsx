import { useState } from 'react';
import { Check, Copy, CornerDownLeft } from 'lucide-react';
import { highlight, TOKEN_COLORS } from '../lib/highlight';

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback dla starszych przeglądarek / braku uprawnień
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

export default function CodeBlock({ code, lang = 'html', title, onInsert }) {
  const [copied, setCopied] = useState(false);
  const tokens = highlight(code, lang);

  const handleCopy = async () => {
    if (await copyText(code)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-editor-border bg-editor-bg shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-editor-border bg-editor-panel px-3 py-1.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${lang === 'css' ? 'bg-sky-500/20 text-sky-300' : 'bg-orange-500/20 text-orange-300'}`}>
            {lang}
          </span>
          {title && <span className="truncate text-xs text-slate-300">{title}</span>}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {onInsert && (
            <button
              type="button"
              onClick={() => onInsert(lang, code)}
              className="flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-300 transition hover:bg-white/10 hover:text-white"
              title={`Wstaw na końcu kodu ${lang.toUpperCase()} w edytorze`}
            >
              <CornerDownLeft size={12} /> Wstaw
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-300 transition hover:bg-white/10 hover:text-white"
            title="Kopiuj do schowka"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            {copied ? 'Skopiowano' : 'Kopiuj'}
          </button>
        </div>
      </div>
      <pre className="scrollbar-dark overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
        <code>
          {tokens.map((t, i) => (
            <span key={i} style={{ color: TOKEN_COLORS[t.t] || TOKEN_COLORS.text }}>
              {t.v}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
