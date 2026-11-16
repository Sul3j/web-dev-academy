import { useEffect, useSyncExternalStore } from 'react';

// Motyw aplikacji: 'light' | 'dark' | 'system' (zapamiętywany w localStorage)
const KEY = 'wda-theme';
const listeners = new Set();
const media = typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)') : null;

function readMode() {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

let mode = readMode();

export function resolveTheme(m = mode) {
  return m === 'system' ? (media?.matches ? 'dark' : 'light') : m;
}

function apply() {
  const dark = resolveTheme() === 'dark';
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

function setMode(next) {
  mode = next;
  try {
    if (next === 'system') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, next);
  } catch {
    /* brak localStorage – motyw działa do odświeżenia strony */
  }
  apply();
  listeners.forEach((l) => l());
}

function subscribe(l) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useTheme() {
  const current = useSyncExternalStore(subscribe, () => mode);

  // Przy trybie systemowym reaguj na zmianę ustawień systemu
  useEffect(() => {
    if (!media) return undefined;
    const onChange = () => {
      if (mode === 'system') {
        apply();
        listeners.forEach((l) => l());
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return { mode: current, theme: resolveTheme(current), setMode };
}

apply();
