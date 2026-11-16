// Prosty renderer tekstów kursu:
// [[kod]] → <code>, **tekst** → <strong>, puste linie → akapity, "- " → lista.

export function Inline({ text, codeClass = '' }) {
  const parts = String(text).split(/(\[\[[\s\S]*?\]\]|\*\*[\s\S]*?\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith('[[') && p.endsWith(']]')) {
      return (
        <code key={i} className={`inline-code ${codeClass}`}>
          {p.slice(2, -2)}
        </code>
      );
    }
    if (p.startsWith('**') && p.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-slate-900 dark:text-slate-50">
          {p.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{p}</span>;
  });
}

export default function RichText({ text }) {
  const blocks = String(text).trim().split(/\n\s*\n/);
  return (
    <div className="space-y-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
      {blocks.map((block, i) => {
        const lines = block.split('\n');
        const items = lines.filter((l) => l.trim().startsWith('- '));
        if (items.length && items.length === lines.length) {
          return (
            <ul key={i} className="space-y-1.5">
              {items.map((l, j) => (
                <li key={j} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                  <span>
                    <Inline text={l.trim().slice(2)} />
                  </span>
                </li>
              ))}
            </ul>
          );
        }
        // Akapit, po którym może nastąpić lista
        const firstItem = lines.findIndex((l) => l.trim().startsWith('- '));
        if (firstItem > 0) {
          return (
            <div key={i} className="space-y-2">
              <p>
                <Inline text={lines.slice(0, firstItem).join(' ')} />
              </p>
              <ul className="space-y-1.5">
                {lines.slice(firstItem).map((l, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    <span>
                      <Inline text={l.trim().replace(/^- /, '')} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        return (
          <p key={i}>
            <Inline text={lines.join(' ')} />
          </p>
        );
      })}
    </div>
  );
}
