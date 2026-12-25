import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  ClipboardList,
  Clock,
  Eye,
  Lightbulb,
  ListChecks,
  Play,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { modules, colorMap, getTrack } from '../data/modules';
import GridPlayground from '../components/GridPlayground';
import { useProgress } from '../context/ProgressContext';
import { navigate } from '../hooks/useHashRoute';
import { runChecks } from '../lib/validator';
import Studio from '../components/Studio';
import CodeBlock from '../components/CodeBlock';
import RichText, { Inline } from '../components/RichText';
import BoxModelVisual from '../components/BoxModelVisual';
import FlexPlayground from '../components/FlexPlayground';
import Celebration from '../components/Celebration';
import { ModuleIcon, ProgressBar } from '../components/ui';

export default function ModulePage({ moduleId, exParam }) {
  const module = modules.find((m) => m.id === moduleId);
  if (!module) {
    return (
      <div className="p-10 text-center">
        <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">Nie znaleziono modułu.</p>
        <a href="#/" className="mt-3 inline-block text-indigo-600 dark:text-indigo-400 hover:underline">
          Wróć na pulpit
        </a>
      </div>
    );
  }
  return <ModuleView key={module.id} module={module} exParam={exParam} />;
}

function ModuleView({ module, exParam }) {
  const { isDone, stats } = useProgress();
  const firstOpen = module.exercises.findIndex((e) => !isDone(e.id));
  const parsed = Number.parseInt(exParam, 10);
  const exIndex = parsed >= 1 && parsed <= module.exercises.length ? parsed - 1 : firstOpen === -1 ? 0 : firstOpen;
  const exercise = module.exercises[exIndex];
  const s = stats.perModule[module.id];
  const c = colorMap[module.color];

  const [leftTab, setLeftTab] = useState(exParam || s.done > 0 ? 'zadanie' : 'teoria');

  return (
    <div className="flex flex-col lg:h-screen">
      {/* Nagłówek modułu */}
      <header className="shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 sm:px-6">
        <nav className="mb-1 flex items-center gap-1 text-xs text-slate-400" aria-label="Okruszki">
          <a href="#/" className="hover:text-slate-600 dark:hover:text-slate-300">
            Pulpit
          </a>
          <ChevronRight size={12} />
          <span>{getTrack(module.track)?.title}</span>
          <ChevronRight size={12} />
          <span className="text-slate-500 dark:text-slate-400">Moduł {module.number}</span>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.grad} text-white shadow-md`}>
              <ModuleIcon name={module.icon} size={22} />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-lg font-extrabold tracking-tight text-slate-900 dark:text-slate-50 sm:text-xl">{module.title}</h1>
              <p className="truncate text-sm text-slate-500 dark:text-slate-400">{module.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="hidden items-center gap-1 sm:flex">
              <Clock size={14} /> {module.duration}
            </span>
            <div className="w-36">
              <div className="mb-1 flex justify-between">
                <span>Postęp modułu</span>
                <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                  {s.done}/{s.total}
                </span>
              </div>
              <ProgressBar value={s.pct} barClass={s.complete ? 'bg-emerald-500' : c.bar} />
            </div>
          </div>
        </div>
      </header>

      <Workspace key={exercise.id} module={module} exercise={exercise} exIndex={exIndex} leftTab={leftTab} setLeftTab={setLeftTab} />
    </div>
  );
}

function getInitialCode(state, module, exercise, exIndex) {
  if (state.code[exercise.id]) return state.code[exercise.id];
  if (exercise.carryOver && exIndex > 0) {
    // Projekt finałowy: zaczynamy od kodu z poprzedniego etapu (jeśli istnieje)
    for (let i = exIndex - 1; i >= 0; i--) {
      const prev = state.code[module.exercises[i].id];
      if (prev) return prev;
    }
  }
  return exercise.starter;
}

function Workspace({ module, exercise, exIndex, leftTab, setLeftTab }) {
  const { state, stats, isDone, completeExercise, reportResult, draftRef, saveCode, clearCode, markHint } = useProgress();
  const [code, setCode] = useState(() => getInitialCode(state, module, exercise, exIndex));
  const [tab, setTab] = useState(exercise.focus || 'html');
  const [results, setResults] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [toast, setToast] = useState(null);
  const initialRef = useRef(code);
  const doneBefore = isDone(exercise.id);

  // Kod z edytora do przeniesienia przez logowanie (kodu startowego nie ma po co przenosić)
  useEffect(() => {
    draftRef.current = code.html !== exercise.starter.html || code.css !== exercise.starter.css ? { id: exercise.id, code } : null;
    return () => {
      draftRef.current = null;
    };
  }, [code, exercise, draftRef]);

  // Autozapis kodu (z opóźnieniem, by nie pisać do localStorage przy każdym znaku)
  useEffect(() => {
    if (code === initialRef.current) return undefined;
    const t = setTimeout(() => saveCode(exercise.id, code), 400);
    return () => clearTimeout(t);
  }, [code, exercise.id, saveCode]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const evaluate = useCallback(
    (current, { fromButton = false } = {}) => {
      const r = runChecks(exercise.checks, current.html, current.css);
      setResults(r);
      const passed = r.every((x) => x.ok);
      reportResult(exercise.id, r, fromButton);
      if (passed && !isDone(exercise.id)) {
        const completesModule = module.exercises.every((e) => e.id === exercise.id || isDone(e.id));
        completeExercise(exercise.id);
        if (completesModule) setTimeout(() => setCelebrate(true), 350);
      }
      if (fromButton) setLeftTab('zadanie');
      return passed;
    },
    [exercise, module, isDone, completeExercise, reportResult, setLeftTab],
  );

  // Po pierwszym sprawdzeniu – sprawdzaj na bieżąco podczas pisania
  useEffect(() => {
    if (!results) return undefined;
    const t = setTimeout(() => evaluate(code), 600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const handleReset = () => {
    if (!window.confirm('Przywrócić kod startowy tego zadania? Twoje zmiany zostaną usunięte.')) return;
    const otherCode = { ...state.code };
    delete otherCode[exercise.id];
    const start = getInitialCode({ code: otherCode }, module, exercise, exIndex);
    setCode(start);
    initialRef.current = start;
    clearCode(exercise.id);
    setResults(null);
  };

  const handleInsert = (lang, snippet) => {
    setCode((c) => ({ ...c, [lang]: `${c[lang].replace(/\s*$/, '')}${c[lang].trim() ? '\n\n' : ''}${snippet}\n` }));
    setTab(lang);
    showToast(`Wstawiono do ${lang === 'css' ? 'style.css' : 'index.html'}`);
  };

  const applySolution = () => {
    setCode(exercise.solution);
    markHint(exercise.id);
    showToast('Wstawiono rozwiązanie – przeanalizuj je w edytorze');
  };

  const isLast = exIndex === module.exercises.length - 1;
  const moduleIdx = modules.findIndex((m) => m.id === module.id);
  const nextModule = modules[moduleIdx + 1];
  const passed = results && results.every((r) => r.ok);
  const goToExercise = (i) => navigate(`modul/${module.id}/${i + 1}`);

  const tabs = [
    { id: 'zadanie', label: 'Zadanie', icon: ClipboardList },
    { id: 'teoria', label: 'Teoria', icon: BookOpen },
    { id: 'sciagawka', label: 'Ściągawka', icon: BookMarked },
  ];

  return (
    <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(360px,40%)_1fr]">
      {/* LEWY PANEL */}
      <section className="flex min-h-0 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="flex shrink-0 gap-1 border-b border-slate-200 dark:border-slate-800 px-3 pt-2" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={leftTab === t.id}
              onClick={() => setLeftTab(t.id)}
              className={`-mb-px flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold transition ${
                leftTab === t.id ? 'border-indigo-600 text-indigo-700 dark:text-indigo-300' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100'
              }`}
            >
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>

        <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          {leftTab === 'zadanie' && (
            <div className="space-y-5 animate-slideup">
              {/* Stepper zadań */}
              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Zadania w module</p>
                <div className="flex flex-wrap gap-2">
                  {module.exercises.map((e, i) => {
                    const done = isDone(e.id);
                    const current = i === exIndex;
                    return (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() => goToExercise(i)}
                        title={e.title}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          current
                            ? 'border-indigo-600 bg-indigo-600 text-white shadow'
                            : done
                              ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-500/20'
                              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-800 dark:hover:text-slate-100'
                        }`}
                      >
                        {done ? <Check size={13} /> : <span className="tabular-nums">{i + 1}</span>}
                        {current && <span className="hidden max-w-[160px] truncate sm:inline">{e.title}</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Treść zadania */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-white dark:from-slate-900 to-slate-50 dark:to-slate-900 p-5">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    Zadanie {exIndex + 1} z {module.exercises.length}
                  </p>
                  {doneBefore && (
                    <span className="flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 size={12} /> Zaliczone
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50">{exercise.title}</h2>
                <p className="mt-1 flex items-start gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                  <Target size={15} className="mt-0.5 shrink-0 text-slate-400" /> {exercise.goal}
                </p>
                <ol className="mt-4 space-y-2.5">
                  {exercise.instructions.map((ins, i) => (
                    <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-slate-700 dark:text-slate-200">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">{i + 1}</span>
                      <span>
                        <Inline text={ins} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Przyciski */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => evaluate(code, { fromButton: true })}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 dark:shadow-none transition hover:bg-indigo-700 active:scale-[.98] sm:flex-none"
                >
                  <Play size={16} /> Sprawdź zadanie
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowHint((v) => !v);
                    markHint(exercise.id);
                  }}
                  className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    showHint ? 'border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-200' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Lightbulb size={16} /> Podpowiedź
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 dark:text-slate-400 transition hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-slate-100"
                >
                  <Eye size={16} /> {showSolution ? 'Ukryj rozwiązanie' : 'Rozwiązanie'}
                </button>
              </div>

              {showHint && (
                <div className="animate-slideup rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-4 text-sm leading-relaxed text-amber-900 dark:text-amber-100">
                  <p className="mb-1 flex items-center gap-1.5 font-semibold">
                    <Lightbulb size={15} /> Podpowiedź
                  </p>
                  <Inline text={exercise.hint} codeClass="!bg-amber-100 !text-amber-900 dark:text-amber-100" />
                </div>
              )}

              {/* Wyniki sprawdzania */}
              {results && (
                <div className={`animate-slideup rounded-2xl border p-4 ${passed ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10' : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'}`}>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
                      <ListChecks size={16} /> Wymagania
                    </p>
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${passed ? 'bg-emerald-200 dark:bg-emerald-500/30 text-emerald-800 dark:text-emerald-200' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                      {results.filter((r) => r.ok).length}/{results.length}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {results.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        {r.ok ? <CheckCircle2 size={18} className="shrink-0 text-emerald-500" /> : <XCircle size={18} className="shrink-0 text-rose-400" />}
                        <span className={r.ok ? 'text-slate-700 dark:text-slate-200' : 'text-slate-600 dark:text-slate-300'}>
                          <Inline text={r.label} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  {!passed && <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Wyniki odświeżają się automatycznie, gdy poprawiasz kod.</p>}
                  {passed && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-emerald-200 dark:border-emerald-500/30 pt-4">
                      <p className="flex items-center gap-2 text-sm font-bold text-emerald-800 dark:text-emerald-200">
                        <Sparkles size={16} /> Brawo! Zadanie zaliczone.
                      </p>
                      {!isLast ? (
                        <button type="button" onClick={() => goToExercise(exIndex + 1)} className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700">
                          Następne zadanie <ArrowRight size={16} />
                        </button>
                      ) : nextModule ? (
                        <button type="button" onClick={() => navigate(`modul/${nextModule.id}`)} className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-700">
                          Moduł {nextModule.number} <ArrowRight size={16} />
                        </button>
                      ) : null}
                    </div>
                  )}
                </div>
              )}

              {showSolution && (
                <div className="animate-slideup space-y-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Przykładowe rozwiązanie. Najlepiej uczysz się, gdy najpierw spróbujesz samodzielnie – ale nie ma wstydu w zajrzeniu!
                  </p>
                  {exercise.solution.html.trim() && <CodeBlock code={exercise.solution.html} lang="html" title="index.html" />}
                  {exercise.solution.css.trim() && <CodeBlock code={exercise.solution.css} lang="css" title="style.css" />}
                  <button type="button" onClick={applySolution} className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                    Zastąp mój kod tym rozwiązaniem
                  </button>
                </div>
              )}
            </div>
          )}

          {leftTab === 'teoria' && (
            <div className="space-y-6 animate-slideup">
              <div className={`rounded-2xl ${colorMap[module.color].soft} p-4`}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Czego się nauczysz</p>
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {module.goals.map((g, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 size={16} className={`mt-0.5 shrink-0 ${colorMap[module.color].text}`} />
                      <span>
                        <Inline text={g} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {module.theory.map((sec, i) => (
                <article key={i} className="space-y-3">
                  <h3 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-slate-50">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-900 dark:bg-indigo-600 text-xs font-bold text-white">{i + 1}</span>
                    {sec.title}
                  </h3>
                  <RichText text={sec.body} />
                  {sec.visual === 'boxmodel' && <BoxModelVisual />}
                  {sec.visual === 'flexplayground' && <FlexPlayground onInsert={handleInsert} />}
                  {sec.visual === 'gridplayground' && <GridPlayground onInsert={handleInsert} />}
                  {sec.example && <CodeBlock code={sec.example.code} lang={sec.example.lang} title="Przykład" onInsert={handleInsert} />}
                </article>
              ))}

              <button
                type="button"
                onClick={() => setLeftTab('zadanie')}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:hover:bg-indigo-500"
              >
                Przejdź do zadań <ArrowRight size={16} />
              </button>
            </div>
          )}

          {leftTab === 'sciagawka' && (
            <div className="space-y-4 animate-slideup">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Gotowe fragmenty kodu. Kliknij <strong>Kopiuj</strong> lub <strong>Wstaw</strong>, aby dodać je na końcu pliku w edytorze.
              </p>
              {module.cheatsheet.map((item, i) => (
                <CodeBlock key={i} code={item.code} lang={item.lang} title={item.title} onInsert={handleInsert} />
              ))}
              <a href="#/sciagawka" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline">
                Pełna ściągawka ze wszystkich modułów <ArrowRight size={14} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* PRAWY PANEL: LIVE STUDIO */}
      <section className="flex min-h-0 flex-col bg-slate-100 dark:bg-slate-800 p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between px-1">
          <p className="flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-200">
            <CircleDashed size={16} className="text-indigo-500" /> Live Studio
          </p>
          <p className="hidden text-xs text-slate-400 sm:block">Kod zapisuje się automatycznie</p>
        </div>
        <Studio
          html={code.html}
          css={code.css}
          onChange={setCode}
          tab={tab}
          onTabChange={setTab}
          onReset={handleReset}
          downloadName={module.final ? 'index.html' : `${exercise.id}.html`}
          pageTitle={module.final ? 'Moje portfolio' : exercise.title}
          className="h-[80vh] lg:h-auto lg:flex-1"
        />
      </section>

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 animate-slideup rounded-xl bg-slate-900 dark:bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xl">{toast}</div>
      )}

      {celebrate && (
        <Celebration
          module={module}
          stats={stats}
          isCourseComplete={stats.doneModules === stats.totalModules}
          nextModule={nextModule}
          onClose={() => setCelebrate(false)}
          onNext={() => {
            setCelebrate(false);
            navigate(`modul/${nextModule.id}`);
          }}
        />
      )}
    </div>
  );
}
