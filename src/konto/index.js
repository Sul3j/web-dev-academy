import { useSyncExternalStore } from 'react';
import { Account } from './sk-konto.js';
import { modules } from '../data/modules';

export const STORAGE_KEY = 'wda-progress-v2';

const readGuest = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

export const account = new Account({
  tool: 'web-dev-academy',
  portal: import.meta.env.VITE_SK_PORTAL || undefined,
  guest: {
    read: () => {
      const completed = readGuest().completed ?? {};
      return modules
        .flatMap((m) => m.exercises)
        .filter((e) => completed[e.id])
        .map((e) => ({ task: e.id, status: 'completed', score: e.checks.length, maxScore: e.checks.length }));
    },
    // Znikają ukończone zadania; kod zapisany bez konta zostaje
    clear: () => localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readGuest(), completed: {} })),
  },
});

const subscribe = (fn) => account.subscribe(fn);
export const useAccount = () => useSyncExternalStore(subscribe, () => account.state);
