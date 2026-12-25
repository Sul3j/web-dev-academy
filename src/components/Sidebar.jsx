import { useEffect, useState } from 'react';
import { BookMarked, CheckCircle2, ChevronDown, Code2, FlaskConical, LayoutDashboard, RotateCcw, X } from 'lucide-react';
import { modules, tracks, colorMap } from '../data/modules';
import { useProgress } from '../context/ProgressContext';
import { ProgressBar, ModuleIcon } from './ui';
import { ThemeSwitch } from './ThemeToggle';
import AccountButton from './AccountButton';
import { useAccount } from '../konto/index.js';

function NavLink({ href, active, icon: Icon, children }) {
  return (
    <a
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
        active ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
      }`}
    >
      <Icon size={18} />
      {children}
    </a>
  );
}

const TRACK_STYLE = {
  html: 'bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300',
  css: 'bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300',
  projekt: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300',
};

export default function Sidebar({ route, open, onClose }) {
  const { stats, resetAll, draftRef } = useProgress();
  const { login } = useAccount();
  const currentModule = route.page === 'modul' ? route.params[0] : null;
  const currentTrack = modules.find((m) => m.id === currentModule)?.track;

  // Domyślnie rozwinięta ścieżka bieżącego modułu (lub pierwsza nieukończona)
  const [expanded, setExpanded] = useState(() => {
    const firstOpen = tracks.find((t) => stats.perTrack[t.id].doneModules < stats.perTrack[t.id].totalModules)?.id || 'html';
    return { [currentTrack || firstOpen]: true };
  });

  useEffect(() => {
    if (currentTrack) setExpanded((e) => (e[currentTrack] ? e : { ...e, [currentTrack]: true }));
  }, [currentTrack]);

  // Przewiń listę do aktywnego modułu
  useEffect(() => {
    const t = setTimeout(() => document.querySelector('aside [data-active="true"]')?.scrollIntoView({ block: 'nearest' }), 50);
    return () => clearTimeout(t);
  }, [currentModule]);

  const handleReset = () => {
    const question = login
      ? 'Usunąć kod zapisany w tej przeglądarce? Ukończone zadania zostaną na Twoim koncie.'
      : 'Czy na pewno usunąć cały postęp i zapisany kod? Tej operacji nie można cofnąć.';
    if (window.confirm(question)) resetAll();
  };

  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" onClick={onClose} aria-hidden="true" />}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 pb-4 pt-5">
          <a href="#/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200">
              <Code2 size={20} />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-slate-50">Web Dev Academy</span>
              <span className="block text-[11px] font-medium text-slate-400">HTML &amp; CSS od zera</span>
            </span>
          </a>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden" aria-label="Zamknij menu">
            <X size={18} />
          </button>
        </div>
        <div className="-mt-1 px-4 pb-3">
          <AccountButton getWork={() => draftRef.current} />
        </div>

        <nav className="scrollbar-thin flex-1 space-y-5 overflow-y-auto px-3 pb-4">
          <div className="space-y-1">
            <NavLink href="#/" active={route.page === 'home'} icon={LayoutDashboard}>
              Pulpit
            </NavLink>
            <NavLink href="#/sciagawka" active={route.page === 'sciagawka'} icon={BookMarked}>
              Ściągawka
            </NavLink>
            <NavLink href="#/piaskownica" active={route.page === 'piaskownica'} icon={FlaskConical}>
              Piaskownica
            </NavLink>
          </div>

          {tracks.map((track) => {
            const ts = stats.perTrack[track.id];
            const isOpen = !!expanded[track.id];
            const list = modules.filter((m) => m.track === track.id);
            return (
              <div key={track.id}>
                <button
                  type="button"
                  onClick={() => setExpanded((e) => ({ ...e, [track.id]: !e[track.id] }))}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  <span className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${TRACK_STYLE[track.id]}`}>{track.short}</span>
                  <span className="flex-1 text-[12px] font-semibold text-slate-500 dark:text-slate-400">{track.title}</span>
                  <span className="text-[11px] tabular-nums text-slate-400">
                    {ts.doneModules}/{ts.totalModules}
                  </span>
                  <ChevronDown size={14} className={`text-slate-400 transition ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <ol className="mt-1 space-y-0.5">
                    {list.map((m) => {
                      const s = stats.perModule[m.id];
                      const active = currentModule === m.id;
                      const c = colorMap[m.color];
                      return (
                        <li key={m.id}>
                          <a
                            href={`#/modul/${m.id}`}
                            data-active={active}
                            className={`group flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 transition ${active ? 'bg-slate-900 dark:bg-indigo-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                                s.complete ? 'bg-emerald-500 text-white' : active ? 'bg-white/15 text-white' : `${c.soft} ${c.text}`
                              }`}
                            >
                              {s.complete ? <CheckCircle2 size={15} /> : <ModuleIcon name={m.icon} size={14} />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className={`block truncate text-[13px] font-semibold ${active ? 'text-white' : 'text-slate-700 dark:text-slate-200'}`}>{m.title.replace('Projekt finałowy: ', '')}</span>
                              <span className="mt-1 flex items-center gap-2">
                                <ProgressBar value={s.pct} height="h-1" className={active ? '!bg-white/20' : ''} barClass={s.complete ? 'bg-emerald-500' : c.bar} />
                                <span className={`shrink-0 text-[10px] tabular-nums ${active ? 'text-slate-300' : 'text-slate-400'}`}>
                                  {s.done}/{s.total}
                                </span>
                              </span>
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                )}
              </div>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 p-4">
          <ThemeSwitch />
          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 p-4 text-white dark:from-indigo-950 dark:to-slate-950 dark:ring-1 dark:ring-white/10">
            <p className="text-xs font-medium text-indigo-200">Twój postęp</p>
            <p className="mt-0.5 text-sm font-bold">
              Ukończono {stats.doneModules}/{stats.totalModules} modułów
            </p>
            <ProgressBar value={stats.pct} className="mt-3 !bg-white/15" barClass="bg-gradient-to-r from-indigo-400 to-fuchsia-400" />
            <p className="mt-2 text-[11px] text-slate-300">
              {stats.doneEx} z {stats.totalEx} zadań · {stats.pct}%
            </p>
          </div>
          <button type="button" onClick={handleReset} className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] text-slate-400 transition hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600">
            <RotateCcw size={12} /> {login ? 'Usuń zapisany kod' : 'Resetuj postęp'}
          </button>
        </div>
      </aside>
    </>
  );
}
