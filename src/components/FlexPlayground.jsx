import { useState } from 'react';
import CodeBlock from './CodeBlock';

const OPTIONS = {
  'flex-direction': ['row', 'column'],
  'justify-content': ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
  'align-items': ['stretch', 'flex-start', 'center', 'flex-end'],
};

export default function FlexPlayground({ onInsert }) {
  const [cfg, setCfg] = useState({ 'flex-direction': 'row', 'justify-content': 'flex-start', 'align-items': 'stretch', gap: 12 });
  const set = (k, v) => setCfg((c) => ({ ...c, [k]: v }));

  const style = {
    display: 'flex',
    flexDirection: cfg['flex-direction'],
    justifyContent: cfg['justify-content'],
    alignItems: cfg['align-items'],
    gap: `${cfg.gap}px`,
  };

  const code = `.kontener {
  display: flex;
  flex-direction: ${cfg['flex-direction']};
  justify-content: ${cfg['justify-content']};
  align-items: ${cfg['align-items']};
  gap: ${cfg.gap}px;
}`;

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {Object.entries(OPTIONS).map(([prop, values]) => (
          <label key={prop} className="block">
            <span className="mb-1 block font-mono text-xs font-medium text-slate-500 dark:text-slate-400">{prop}</span>
            <select
              value={cfg[prop]}
              onChange={(e) => set(prop, e.target.value)}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 font-mono text-sm text-slate-800 dark:text-slate-100 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-500/30"
            >
              {values.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        ))}
        <label className="block">
          <span className="mb-1 block font-mono text-xs font-medium text-slate-500 dark:text-slate-400">gap: {cfg.gap}px</span>
          <input type="range" min="0" max="40" value={cfg.gap} onChange={(e) => set('gap', Number(e.target.value))} className="w-full accent-indigo-600" />
        </label>
      </div>

      <div className="h-56 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2" style={style}>
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="flex items-center justify-center rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 font-bold text-white shadow"
            style={{ minWidth: 48, minHeight: 40, padding: n === 2 ? '22px 18px' : '10px 18px' }}
          >
            {n}
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400">
        Element 2 jest wyższy, aby było widać działanie <code className="inline-code">align-items</code>.
      </p>
      <CodeBlock code={code} lang="css" title="Wygenerowany CSS" onInsert={onInsert} />
    </div>
  );
}
