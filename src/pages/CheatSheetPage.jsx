import { useMemo, useState } from 'react';
import { BookMarked, Search } from 'lucide-react';
import { modules, tracks, colorMap } from '../data/modules';
import CodeBlock from '../components/CodeBlock';
import { ModuleIcon } from '../components/ui';

export default function CheatSheetPage() {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState('all');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return modules
      .filter((m) => track === 'all' || m.track === track)
      .map((m) => ({
        module: m,
        items: m.cheatsheet.filter((it) => !q || it.title.toLowerCase().includes(q) || it.code.toLowerCase().includes(q) || m.title.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length);
  }, [query, track]);

  const chip = (id, label) => (
    <button
      key={id}
      type="button"
      onClick={() => setTrack(id)}
      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${track === id ? 'bg-slate-900 dark:bg-indigo-600 text-white' : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}
    >
      {label}
    </button>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8">
      <header>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
          <BookMarked className="text-indigo-600 dark:text-indigo-400" /> Ściągawka
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Najważniejsze fragmenty HTML i CSS z całego kursu – gotowe do skopiowania.</p>
      </header>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <label className="relative flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Szukaj, np. grid, tabela, hover, input…"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-2.5 pl-9 pr-3 text-sm shadow-sm focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:focus:ring-indigo-500/30"
          />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {chip('all', 'Wszystko')}
          {tracks.map((t) => chip(t.id, t.short))}
        </div>
      </div>

      {/* Szybki skok do modułu */}
      <nav className="flex flex-wrap gap-1.5" aria-label="Moduły">
        {groups.map(({ module: m }) => (
          <a key={m.id} href={`#/sciagawka`} onClick={(e) => { e.preventDefault(); document.getElementById(`sc-${m.id}`)?.scrollIntoView({ behavior: 'smooth' }); }} className="rounded-lg bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-300 ring-1 ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/60">
            {m.title.replace('Projekt finałowy: ', '')}
          </a>
        ))}
      </nav>

      {groups.length === 0 && <p className="rounded-xl bg-white dark:bg-slate-900 p-6 text-center text-sm text-slate-500 dark:text-slate-400">Brak wyników dla „{query}”.</p>}

      {groups.map(({ module: m, items }) => (
        <section key={m.id} id={`sc-${m.id}`} className="scroll-mt-20">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-800 dark:text-slate-100">
            <span className={`flex h-7 w-7 items-center justify-center rounded-lg ${colorMap[m.color].soft} ${colorMap[m.color].text}`}>
              <ModuleIcon name={m.icon} size={15} />
            </span>
            Moduł {m.number}: {m.title}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((it, i) => (
              <CodeBlock key={i} code={it.code} lang={it.lang} title={it.title} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
