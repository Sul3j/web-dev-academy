import { ArrowRight, BookOpen, CheckCircle2, Clock, Code2, Download, FlaskConical, ListChecks, Play, Trophy } from 'lucide-react';
import { modules, tracks, colorMap } from '../data/modules';
import { useProgress } from '../context/ProgressContext';
import { useAccount } from '../konto/index.js';
import { ModuleIcon, ProgressBar, ProgressRing, plural } from '../components/ui';

const TRACK_HEADER = {
  html: { badge: 'bg-orange-100 dark:bg-orange-500/20 text-orange-700 dark:text-orange-300', bar: 'bg-orange-500', grad: 'from-orange-500 to-amber-500' },
  css: { badge: 'bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-300', bar: 'bg-sky-500', grad: 'from-sky-500 to-blue-600' },
  projekt: { badge: 'bg-indigo-100 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300', bar: 'bg-indigo-600', grad: 'from-indigo-600 to-fuchsia-600' },
};

function StatCard({ icon: Icon, label, value, sub, tint }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tint}`}>
          <Icon size={20} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p>
          <p className="text-xl font-extrabold tabular-nums text-slate-900 dark:text-slate-50">
            {value} {sub && <span className="text-sm font-semibold text-slate-400">{sub}</span>}
          </p>
        </div>
      </div>
    </div>
  );
}

function ModuleCard({ m, s }) {
  const c = colorMap[m.color];
  const status = s.complete ? 'Ukończono' : s.done > 0 ? 'W trakcie' : 'Nie rozpoczęto';
  return (
    <a
      href={`#/modul/${m.id}`}
      className={`group flex flex-col rounded-2xl border bg-white dark:bg-slate-900 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${m.final ? 'border-indigo-200 dark:border-indigo-500/40 ring-1 ring-indigo-100 dark:ring-indigo-500/30' : 'border-slate-200 dark:border-slate-800'}`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.grad} text-white shadow-md`}>
          <ModuleIcon name={m.icon} size={20} />
        </span>
        <span
          className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
            s.complete ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : s.done > 0 ? 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
          }`}
        >
          {s.complete && <CheckCircle2 size={11} />}
          {status}
        </span>
      </div>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">Moduł {m.number}</p>
      <h3 className="mt-0.5 font-bold leading-snug text-slate-900 dark:text-slate-50">{m.title.replace('Projekt finałowy: ', '')}</h3>
      <p className="mt-1 line-clamp-2 flex-1 text-[13px] text-slate-500 dark:text-slate-400">{m.subtitle}</p>
      <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
        <span className="flex items-center gap-1">
          <Clock size={12} /> {m.duration}
        </span>
        <span className="flex items-center gap-1">
          <BookOpen size={12} /> {plural(m.theory.length, ['dział', 'działy', 'działów'])}
        </span>
        <span className="flex items-center gap-1">
          <ListChecks size={12} /> {plural(s.total, ['zadanie', 'zadania', 'zadań'])}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <ProgressBar value={s.pct} barClass={s.complete ? 'bg-emerald-500' : c.bar} />
        <span className="text-[11px] font-semibold tabular-nums text-slate-600 dark:text-slate-300">
          {s.done}/{s.total}
        </span>
      </div>
    </a>
  );
}

export default function Dashboard() {
  const { stats, nextExercise, state } = useProgress();
  const { login } = useAccount();
  const started = stats.doneEx > 0 || Object.keys(state.code).some((k) => k !== 'sandbox');
  const allDone = stats.doneModules === stats.totalModules;
  const totalMinutes = modules.reduce((sum, m) => sum + parseInt(m.duration, 10), 0);
  const finalModule = modules[modules.length - 1];

  const ctaHref = nextExercise
    ? `#/modul/${nextExercise.module.id}/${nextExercise.module.exercises.indexOf(nextExercise.exercise) + 1}`
    : `#/modul/${finalModule.id}/${finalModule.exercises.length}`;

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 text-white shadow-xl shadow-indigo-200 dark:shadow-none sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-400/30 blur-3xl" />
        <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
              <Code2 size={14} /> Interaktywny kurs HTML &amp; CSS
            </span>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
              {allDone ? 'Kurs ukończony – gratulacje!' : started ? 'Witaj z powrotem! Kontynuujmy naukę.' : 'Zbuduj swoją pierwszą stronę internetową od zera.'}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-indigo-100">
              {allDone
                ? 'Wszystkie moduły zaliczone. Pobierz swoje portfolio, opublikuj je i wróć do piaskownicy, by eksperymentować dalej.'
                : `${stats.totalModules} modułów w dwóch ścieżkach – HTML i CSS – oraz projekt finałowy. Od pierwszego znacznika, przez formularze, Flexbox, Grid i animacje, aż po własną, responsywną stronę.`}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={ctaHref} className="flex items-center gap-2 rounded-xl bg-white dark:bg-slate-900 px-5 py-3 text-sm font-bold text-indigo-700 dark:text-indigo-300 shadow-lg transition hover:bg-indigo-50 dark:hover:bg-indigo-500/15">
                {allDone ? <Download size={18} /> : <Play size={18} />}
                {allDone ? 'Otwórz projekt finałowy' : started ? 'Kontynuuj naukę' : 'Zacznij od modułu 1'}
              </a>
              <a href="#/piaskownica" className="flex items-center gap-2 rounded-xl bg-white/15 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/25">
                <FlaskConical size={18} /> Piaskownica
              </a>
            </div>
            {nextExercise && started && (
              <p className="mt-3 text-xs text-indigo-200">
                Następne: Moduł {nextExercise.module.number} ({nextExercise.module.title}) · {nextExercise.exercise.title}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-white/10 p-4 backdrop-blur">
            <ProgressRing value={stats.pct} size={112} stroke={10}>
              <span className="text-2xl font-extrabold tabular-nums">{stats.pct}%</span>
              <span className="text-[10px] font-medium text-indigo-100">kursu</span>
            </ProgressRing>
            <div className="space-y-1.5">
              <p className="text-sm font-bold">
                Ukończono {stats.doneModules}/{stats.totalModules} modułów
              </p>
              {tracks.map((t) => (
                <p key={t.id} className="text-xs text-indigo-100">
                  {t.short}: {stats.perTrack[t.id].doneModules}/{stats.perTrack[t.id].totalModules}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATYSTYKI */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Trophy} label="Ukończone moduły" value={stats.doneModules} sub={`/ ${stats.totalModules}`} tint="bg-amber-50 dark:bg-amber-500/10 text-amber-600" />
        <StatCard icon={ListChecks} label="Zaliczone zadania" value={stats.doneEx} sub={`/ ${stats.totalEx}`} tint="bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600" />
        <StatCard icon={BookOpen} label="Działy teorii" value={modules.reduce((s, m) => s + m.theory.length, 0)} tint="bg-sky-50 dark:bg-sky-500/10 text-sky-600" />
        <StatCard icon={Clock} label="Czas kursu" value={`~${Math.round(totalMinutes / 60)} h`} sub={`${totalMinutes} min`} tint="bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400" />
      </section>

      {/* ŚCIEŻKI */}
      {tracks.map((t) => {
        const ts = stats.perTrack[t.id];
        const h = TRACK_HEADER[t.id];
        const list = modules.filter((m) => m.track === t.id);
        return (
          <section key={t.id}>
            <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${h.badge}`}>{t.short}</span>
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">{t.title}</h2>
                </div>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.description}</p>
              </div>
              <div className="w-48">
                <div className="mb-1 flex justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {ts.doneModules}/{ts.totalModules} modułów
                  </span>
                  <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">{ts.pct}%</span>
                </div>
                <ProgressBar value={ts.pct} barClass={h.bar} />
              </div>
            </div>
            <div className={`grid gap-4 ${t.id === 'projekt' ? 'sm:grid-cols-2' : 'sm:grid-cols-2 xl:grid-cols-3'}`}>
              {list.map((m) => (
                <ModuleCard key={m.id} m={m} s={stats.perModule[m.id]} />
              ))}
              {t.id === 'projekt' && (
                <div className="flex flex-col justify-center rounded-2xl border border-dashed border-indigo-200 dark:border-indigo-500/40 bg-indigo-50/50 dark:bg-indigo-500/10 p-5 text-sm text-indigo-900 dark:text-indigo-100">
                  <p className="font-bold">Jak przygotować się do projektu?</p>
                  <p className="mt-1 text-indigo-800/80 dark:text-indigo-200/80">
                    Projekt łączy wiedzę z obu ścieżek: semantyczny HTML, formularze, Flexbox, Grid, media queries i zmienne CSS. Najlepiej podejść do niego po ukończeniu ścieżek HTML i CSS.
                  </p>
                  <a href={`#/modul/${list[0].id}`} className="mt-3 inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300 hover:underline">
                    Zobacz plan projektu <ArrowRight size={14} />
                  </a>
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* JAK TO DZIAŁA */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-slate-50">Jak uczyć się w Web Dev Academy?</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            { icon: BookOpen, title: '1. Przeczytaj teorię', text: 'Szczegółowe wyjaśnienia z przykładami, które jednym kliknięciem wstawisz do edytora.', tint: 'bg-sky-50 dark:bg-sky-500/10 text-sky-600' },
            { icon: Code2, title: '2. Pisz kod w Live Studio', text: 'Edytor jak w VS Code i podgląd, który zmienia się na żywo – także w widoku telefonu.', tint: 'bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400' },
            { icon: CheckCircle2, title: '3. Sprawdź zadanie', text: 'Automatyczne testy pokażą, które wymagania są spełnione. Utknięcie? Skorzystaj z podpowiedzi.', tint: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600' },
          ].map((step) => (
            <div key={step.title} className="flex gap-3">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${step.tint}`}>
                <step.icon size={20} />
              </span>
              <div>
                <p className="font-bold text-slate-800 dark:text-slate-100">{step.title}</p>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{step.text}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-950 px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
          {login
            ? 'Ukończone zadania zapisują się na Twoim koncie i zobaczysz je na każdym komputerze. Kod zostaje tylko w tej przeglądarce i znika po wylogowaniu, więc ważny projekt pobierz na dysk.'
            : 'Postęp i Twój kod zapisują się automatycznie w pamięci tej przeglądarki (LocalStorage). Na innym komputerze lub w trybie prywatnym zaczniesz od nowa.'}
        </p>
      </section>
    </div>
  );
}
