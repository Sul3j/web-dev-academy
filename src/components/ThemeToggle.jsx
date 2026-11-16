import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const OPTIONS = [
  { id: 'light', label: 'Jasny', icon: Sun },
  { id: 'dark', label: 'Ciemny', icon: Moon },
  { id: 'system', label: 'Systemowy', icon: Monitor },
];

// Przełącznik segmentowy (panel boczny)
export function ThemeSwitch() {
  const { mode, setMode } = useTheme();
  return (
    <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800" role="radiogroup" aria-label="Motyw aplikacji">
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={mode === o.id}
          onClick={() => setMode(o.id)}
          title={`Motyw: ${o.label.toLowerCase()}`}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold transition ${
            mode === o.id ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-950 dark:text-white' : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100'
          }`}
        >
          <o.icon size={13} />
          {o.label}
        </button>
      ))}
    </div>
  );
}

// Pojedynczy przycisk przełączający jasny ↔ ciemny (górny pasek na telefonie)
export function ThemeButton() {
  const { theme, setMode } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setMode(dark ? 'light' : 'dark')}
      className="rounded-lg p-1.5 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      aria-label={dark ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'}
      title={dark ? 'Jasny motyw' : 'Ciemny motyw'}
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
