import { useState } from 'react';
import CodeBlock from './CodeBlock';

export default function GridPlayground({ onInsert }) {
  const [cols, setCols] = useState(3);
  const [gap, setGap] = useState(12);
  const [span, setSpan] = useState(1);
  const [mode, setMode] = useState('fr');

  const template = mode === 'fr' ? `repeat(${cols}, 1fr)` : mode === 'sidebar' ? '150px 1fr' : 'repeat(auto-fit, minmax(100px, 1fr))';

  const code = `.siatka {
  display: grid;
  grid-template-columns: ${template};
  gap: ${gap}px;
}${span > 1 ? `\n\n.pierwszy {\n  grid-column: span ${span};\n}` : ''}`;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block font-mono text-xs font-medium text-slate-500 dark:text-slate-400">grid-template-columns</span>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 font-mono text-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-500/30"
          >
            <option value="fr">repeat(N, 1fr)</option>
            <option value="sidebar">150px 1fr</option>
            <option value="auto">repeat(auto-fit, minmax(100px, 1fr))</option>
          </select>
        </label>
        <label className={`block ${mode !== 'fr' ? 'opacity-40' : ''}`}>
          <span className="mb-1 block font-mono text-xs font-medium text-slate-500 dark:text-slate-400">liczba kolumn: {cols}</span>
          <input type="range" min="1" max="6" value={cols} disabled={mode !== 'fr'} onChange={(e) => setCols(Number(e.target.value))} className="w-full accent-emerald-600" />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-xs font-medium text-slate-500 dark:text-slate-400">gap: {gap}px</span>
          <input type="range" min="0" max="32" value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full accent-emerald-600" />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-xs font-medium text-slate-500 dark:text-slate-400">pierwszy element: span {span}</span>
          <input type="range" min="1" max="3" value={span} onChange={(e) => setSpan(Number(e.target.value))} className="w-full accent-emerald-600" />
        </label>
      </div>

      <div className="rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2" style={{ display: 'grid', gridTemplateColumns: template, gap }}>
        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className={`flex h-12 items-center justify-center rounded-md font-bold text-white shadow ${i === 0 ? 'bg-amber-500' : 'bg-gradient-to-br from-emerald-500 to-teal-600'}`}
            style={i === 0 && span > 1 ? { gridColumn: `span ${span}` } : undefined}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <CodeBlock code={code} lang="css" title="Wygenerowany CSS" onInsert={onInsert} />
    </div>
  );
}
