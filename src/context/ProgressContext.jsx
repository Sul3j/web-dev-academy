import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { modules } from '../data/modules';

const STORAGE_KEY = 'wda-progress-v2';

const emptyState = () => ({ completed: {}, code: {}, hintsUsed: {}, lastExercise: null, startedAt: Date.now() });

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    return { ...emptyState(), ...JSON.parse(raw) };
  } catch {
    return emptyState();
  }
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* brak dostępu do localStorage (np. tryb prywatny) – działamy w pamięci */
    }
  }, [state]);

  const completeExercise = useCallback((exId) => {
    setState((s) => (s.completed[exId] ? s : { ...s, completed: { ...s.completed, [exId]: Date.now() } }));
  }, []);

  const saveCode = useCallback((exId, code) => {
    setState((s) => ({ ...s, code: { ...s.code, [exId]: code }, lastExercise: exId.startsWith('sandbox') ? s.lastExercise : exId }));
  }, []);

  const clearCode = useCallback((exId) => {
    setState((s) => {
      const code = { ...s.code };
      delete code[exId];
      return { ...s, code };
    });
  }, []);

  const markHint = useCallback((exId) => {
    setState((s) => ({ ...s, hintsUsed: { ...s.hintsUsed, [exId]: true } }));
  }, []);

  const resetAll = useCallback(() => setState(emptyState()), []);

  const stats = useMemo(() => {
    const perModule = {};
    const perTrack = {};
    let doneEx = 0;
    let totalEx = 0;
    let doneModules = 0;
    for (const m of modules) {
      const total = m.exercises.length;
      const done = m.exercises.filter((e) => state.completed[e.id]).length;
      perModule[m.id] = { done, total, complete: done === total, pct: Math.round((done / total) * 100) };
      const t = (perTrack[m.track] ||= { doneModules: 0, totalModules: 0, doneEx: 0, totalEx: 0 });
      t.totalModules += 1;
      t.totalEx += total;
      t.doneEx += done;
      if (done === total) t.doneModules += 1;
      t.pct = Math.round((t.doneEx / t.totalEx) * 100);
      doneEx += done;
      totalEx += total;
      if (done === total) doneModules += 1;
    }
    return {
      perModule,
      perTrack,
      doneEx,
      totalEx,
      doneModules,
      totalModules: modules.length,
      pct: totalEx ? Math.round((doneEx / totalEx) * 100) : 0,
    };
  }, [state.completed]);

  // Następne nieukończone zadanie (do przycisku "Kontynuuj naukę")
  const nextExercise = useMemo(() => {
    for (const m of modules) {
      const ex = m.exercises.find((e) => !state.completed[e.id]);
      if (ex) return { module: m, exercise: ex };
    }
    return null;
  }, [state.completed]);

  const value = {
    state,
    stats,
    nextExercise,
    isDone: (exId) => !!state.completed[exId],
    completeExercise,
    saveCode,
    clearCode,
    markHint,
    resetAll,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress musi być użyty wewnątrz ProgressProvider');
  return ctx;
}
