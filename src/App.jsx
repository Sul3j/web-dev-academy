import { useEffect, useState } from 'react';
import { Code2, Menu } from 'lucide-react';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { useHashRoute } from './hooks/useHashRoute';
import Sidebar from './components/Sidebar';
import { ThemeButton } from './components/ThemeToggle';
import Dashboard from './pages/Dashboard';
import ModulePage from './pages/ModulePage';
import CheatSheetPage from './pages/CheatSheetPage';
import SandboxPage from './pages/SandboxPage';

function Shell() {
  const route = useHashRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  const { stats } = useProgress();

  useEffect(() => {
    setMenuOpen(false);
    if (route.page !== 'modul') window.scrollTo(0, 0);
  }, [route.page, route.params.join('/')]); // eslint-disable-line react-hooks/exhaustive-deps

  let content;
  switch (route.page) {
    case 'modul':
      content = <ModulePage moduleId={route.params[0]} exParam={route.params[1]} />;
      break;
    case 'sciagawka':
      content = <CheatSheetPage />;
      break;
    case 'piaskownica':
      content = <SandboxPage />;
      break;
    default:
      content = <Dashboard />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      <Sidebar route={route} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Górny pasek na telefonie/tablecie */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 px-4 py-2.5 backdrop-blur lg:hidden">
          <button type="button" onClick={() => setMenuOpen(true)} className="rounded-lg p-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Otwórz menu">
            <Menu size={22} />
          </button>
          <a href="#/" className="flex items-center gap-2 font-extrabold text-slate-900 dark:text-slate-50">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Code2 size={16} />
            </span>
            Web Dev Academy
          </a>
          <div className="flex items-center gap-1">
            <span className="rounded-full bg-indigo-50 dark:bg-indigo-500/15 px-2 py-0.5 text-xs font-semibold tabular-nums text-indigo-700 dark:text-indigo-300">
              {stats.doneModules}/{stats.totalModules}
            </span>
            <ThemeButton />
          </div>
        </div>
        <main className="min-w-0 flex-1">{content}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <Shell />
    </ProgressProvider>
  );
}
