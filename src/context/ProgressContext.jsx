import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { modules } from '../data/modules';
import { account, STORAGE_KEY, useAccount } from '../konto/index.js';

const emptyState = () => ({ completed: {}, code: {}, hintsUsed: {}, lastExercise: null, startedAt: Date.now() });

// Stan zalogowanego ucznia ma klucz z loginem (scope), gość ma klucz taki jak zawsze (scope = '')
function load(scope) {
  try {
    const raw = localStorage.getItem(scope + STORAGE_KEY);
    if (!raw) return emptyState();
    return { ...emptyState(), ...JSON.parse(raw) };
  } catch {
    return emptyState();
  }
}

function save(scope, state) {
  if (account.scope !== scope) return; // konto się zmieniło: nie zapisujemy pod kluczem poprzedniej osoby
  try {
    localStorage.setItem(scope + STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* brak dostępu do localStorage (np. tryb prywatny) – działamy w pamięci */
  }
}

const withCode = (s, exId, code) => ({ ...s, code: { ...s.code, [exId]: code }, lastExercise: exId.startsWith('sandbox') ? s.lastExercise : exId });

function initialState(scope) {
  const state = load(scope);
  // Kod, który uczeń pisał, zanim kliknął „Zaloguj się”
  const carried = scope ? account.takeCarry() : null;
  if (!carried?.code) return state;
  const next = withCode(state, carried.id, carried.code);
  save(scope, next);
  return next;
}

const ProgressContext = createContext(null);

// Zmiana konta montuje aplikację od nowa, więc w edytorze nie zostaje kod poprzedniej osoby
export function ProgressProvider({ children }) {
  const { login } = useAccount();
  return <AccountProgress key={login ?? ''}>{children}</AccountProgress>;
}

function AccountProgress({ children }) {
  const { login, tasks } = useAccount();
  const [scope] = useState(() => account.scope);
  const [stored, setState] = useState(() => initialState(scope));
  const draftRef = useRef(null); // { id, code } z otwartego edytora

  useEffect(() => save(scope, stored), [scope, stored]);

  // Zalogowany uczeń widzi zadania ukończone na swoim koncie, gość te z przeglądarki
  const state = useMemo(
    () => (login ? { ...stored, completed: Object.fromEntries(Object.entries(tasks).filter(([, t]) => t.status === 'completed').map(([id]) => [id, true])) } : stored),
    [login, tasks, stored],
  );

  /** Podejście (przycisk „Sprawdź”) albo pierwsze ukończenie. Sprawdzanie w trakcie pisania nie jest podejściem. */
  const reportResult = useCallback((exId, results, fromButton) => {
    const score = results.filter((r) => r.ok).length;
    const passed = score === results.length;
    if (!fromButton && !(passed && account.state.tasks[exId]?.status !== 'completed')) return;
    account.report({ task: exId, status: passed ? 'completed' : 'attempted', score, maxScore: results.length });
  }, []);

  const completeExercise = useCallback((exId) => {
    if (account.state.login) return; // zapisuje reportResult
    setState((s) => (s.completed[exId] ? s : { ...s, completed: { ...s.completed, [exId]: Date.now() } }));
  }, []);

  const saveCode = useCallback((exId, code) => {
    setState((s) => withCode(s, exId, code));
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
    reportResult,
    draftRef,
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
