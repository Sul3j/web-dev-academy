import { szkielet, head, body } from './html1';
import { atrybuty, tekst, listy } from './html2';
import { tabele, formularze, multimedia, blokowe } from './html3';
import { wprowadzenie, selektory, kolory, typografia } from './css1';
import { tla, pudelkowy, pozycjonowanie } from './css2';
import { flexbox, grid, responsywnosc } from './css3';
import { animacje, pseudo, zaawansowane } from './css4';
import { wstep, narzedzia, grafika, dostepnosc } from './html4';
import { kaskada, formularzeCss, nowoczesny } from './css5';
import { portfolio } from './projekt';

// Ścieżki nauki (grupy modułów)
export const tracks = [
  { id: 'html', title: 'Ścieżka HTML', short: 'HTML', description: 'Struktura i treść strony – od działania internetu, przez formularze i grafikę, po dostępność i SEO.', icon: 'FileCode2' },
  { id: 'css', title: 'Ścieżka CSS', short: 'CSS', description: 'Wygląd i układ – od selektorów, przez Flexbox i Grid, po animacje i zaawansowane techniki.', icon: 'Paintbrush' },
  { id: 'projekt', title: 'Projekt finałowy', short: 'Projekt', description: 'Połącz całą wiedzę i zbuduj własną, responsywną stronę-portfolio.', icon: 'Rocket' },
];

// Kolejność modułów zgodna z kursami HTML i CSS na szybkie-kursiki.pl (id modułów się nie zmieniają, postępy zostają).
const ordered = [
  // HTML
  wstep,
  szkielet,
  atrybuty,
  head,
  narzedzia,
  tekst,
  listy,
  grafika,
  tabele,
  blokowe,
  body,
  formularze,
  multimedia,
  dostepnosc,
  // CSS
  wprowadzenie,
  selektory,
  kaskada,
  kolory,
  typografia,
  pudelkowy,
  tla,
  pozycjonowanie,
  pseudo,
  flexbox,
  grid,
  responsywnosc,
  animacje,
  zaawansowane,
  formularzeCss,
  nowoczesny,
  // Projekt
  portfolio,
];

// Numer globalny (1, 2, 3…) i numer w ścieżce
const trackCounters = {};
export const modules = ordered.map((m, i) => {
  trackCounters[m.track] = (trackCounters[m.track] || 0) + 1;
  return { ...m, number: i + 1, trackNumber: trackCounters[m.track], final: m.track === 'projekt' };
});

export const getModule = (id) => modules.find((m) => m.id === id);
export const getTrack = (id) => tracks.find((t) => t.id === id);

// Klasy Tailwind dla kolorów modułów (pełne nazwy – żeby Tailwind je wykrył)
export const colorMap = {
  orange: { soft: 'bg-orange-50 dark:bg-orange-500/15', text: 'text-orange-600 dark:text-orange-400', grad: 'from-orange-500 to-amber-600', bar: 'bg-orange-500' },
  amber: { soft: 'bg-amber-50 dark:bg-amber-500/15', text: 'text-amber-600 dark:text-amber-400', grad: 'from-amber-500 to-orange-600', bar: 'bg-amber-500' },
  rose: { soft: 'bg-rose-50 dark:bg-rose-500/15', text: 'text-rose-600 dark:text-rose-400', grad: 'from-rose-500 to-pink-600', bar: 'bg-rose-500' },
  pink: { soft: 'bg-pink-50 dark:bg-pink-500/15', text: 'text-pink-600 dark:text-pink-400', grad: 'from-pink-500 to-rose-600', bar: 'bg-pink-500' },
  fuchsia: { soft: 'bg-fuchsia-50 dark:bg-fuchsia-500/15', text: 'text-fuchsia-600 dark:text-fuchsia-400', grad: 'from-fuchsia-500 to-purple-600', bar: 'bg-fuchsia-500' },
  violet: { soft: 'bg-violet-50 dark:bg-violet-500/15', text: 'text-violet-600 dark:text-violet-400', grad: 'from-violet-500 to-purple-600', bar: 'bg-violet-500' },
  indigo: { soft: 'bg-indigo-50 dark:bg-indigo-500/15', text: 'text-indigo-600 dark:text-indigo-400', grad: 'from-indigo-600 to-fuchsia-600', bar: 'bg-indigo-600' },
  blue: { soft: 'bg-blue-50 dark:bg-blue-500/15', text: 'text-blue-600 dark:text-blue-400', grad: 'from-blue-500 to-indigo-600', bar: 'bg-blue-500' },
  sky: { soft: 'bg-sky-50 dark:bg-sky-500/15', text: 'text-sky-600 dark:text-sky-400', grad: 'from-sky-500 to-blue-600', bar: 'bg-sky-500' },
  cyan: { soft: 'bg-cyan-50 dark:bg-cyan-500/15', text: 'text-cyan-600 dark:text-cyan-400', grad: 'from-cyan-500 to-sky-600', bar: 'bg-cyan-500' },
  teal: { soft: 'bg-teal-50 dark:bg-teal-500/15', text: 'text-teal-600 dark:text-teal-400', grad: 'from-teal-500 to-emerald-600', bar: 'bg-teal-500' },
  emerald: { soft: 'bg-emerald-50 dark:bg-emerald-500/15', text: 'text-emerald-600 dark:text-emerald-400', grad: 'from-emerald-500 to-teal-600', bar: 'bg-emerald-500' },
  lime: { soft: 'bg-lime-50 dark:bg-lime-500/15', text: 'text-lime-700 dark:text-lime-400', grad: 'from-lime-500 to-green-600', bar: 'bg-lime-500' },
};
