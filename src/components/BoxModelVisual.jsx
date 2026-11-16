import { useState } from 'react';

const LAYERS = {
  margin: { label: 'margin', desc: 'Margines – przezroczysty odstęp na zewnątrz ramki, oddziela element od sąsiadów.', cls: 'bg-orange-100 border-orange-300 dark:bg-orange-500/15 dark:border-orange-400/60', active: 'ring-orange-400' },
  border: { label: 'border', desc: 'Ramka – linia otaczająca padding i treść. Ma grubość, styl i kolor.', cls: 'bg-yellow-200 border-yellow-400 dark:bg-yellow-400/20 dark:border-yellow-400/70', active: 'ring-yellow-500' },
  padding: { label: 'padding', desc: 'Dopełnienie – odstęp wewnątrz, między treścią a ramką. Ma kolor tła elementu.', cls: 'bg-emerald-100 border-emerald-300 dark:bg-emerald-500/20 dark:border-emerald-400/60', active: 'ring-emerald-500' },
  content: { label: 'content', desc: 'Treść – tekst lub obrazek. Jej rozmiar ustalają width i height.', cls: 'bg-sky-200 border-sky-400 dark:bg-sky-500/30 dark:border-sky-400/70', active: 'ring-sky-500' },
};

export default function BoxModelVisual() {
  const [hover, setHover] = useState(null);

  const layer = (key, children, pad) => (
    <div
      onMouseEnter={(e) => {
        e.stopPropagation();
        setHover(key);
      }}
      onMouseLeave={(e) => {
        e.stopPropagation();
        setHover(null);
      }}
      className={`relative rounded-lg border-2 border-dashed ${LAYERS[key].cls} ${pad} transition ${hover === key ? `ring-4 ${LAYERS[key].active}` : ''}`}
    >
      <span className="absolute left-2 top-1 font-mono text-[11px] font-semibold text-slate-600 dark:text-slate-300">{LAYERS[key].label}</span>
      {children}
    </div>
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div onMouseLeave={() => setHover(null)}>
        {layer(
          'margin',
          layer('border', layer('padding', layer('content', <div className="py-3 text-center font-mono text-sm text-sky-900 dark:text-sky-100">Treść elementu</div>, 'px-4 pt-6 pb-2'), 'p-6 pt-7'), 'p-5 pt-7'),
          'p-5 pt-7',
        )}
      </div>
      <p className="mt-3 min-h-[2.5rem] text-sm text-slate-600 dark:text-slate-300">
        {hover ? (
          <>
            <code className="inline-code">{LAYERS[hover].label}</code> – {LAYERS[hover].desc.split(' – ')[1]}
          </>
        ) : (
          'Najedź kursorem na warstwę, aby zobaczyć jej opis.'
        )}
      </p>
    </div>
  );
}
