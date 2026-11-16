import { useMemo } from 'react';
import { ArrowRight, PartyPopper, Trophy, X } from 'lucide-react';

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6'];

export function Confetti({ count = 80 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.2 + Math.random() * 1.8,
        color: COLORS[i % COLORS.length],
        size: 6 + Math.random() * 6,
        round: Math.random() > 0.5,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.5,
            background: p.color,
            borderRadius: p.round ? '50%' : 2,
            animation: `fall ${p.duration}s ${p.delay}s ease-in forwards`,
            transform: 'translateY(-10vh)',
          }}
        />
      ))}
    </div>
  );
}

export default function Celebration({ module, isCourseComplete, nextModule, onNext, onClose, stats }) {
  return (
    <>
      <Confetti />
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="celebration-title">
        <div className="relative w-full max-w-md animate-pop rounded-3xl bg-white dark:bg-slate-900 p-8 text-center shadow-2xl">
          <button type="button" onClick={onClose} className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-600 dark:hover:text-slate-300" aria-label="Zamknij">
            <X size={18} />
          </button>
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-lg">
            {isCourseComplete ? <Trophy size={40} /> : <PartyPopper size={40} />}
          </div>
          <h2 id="celebration-title" className="text-2xl font-extrabold text-slate-900 dark:text-slate-50">
            {isCourseComplete ? 'Kurs ukończony!' : 'Moduł ukończony!'}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            {isCourseComplete
              ? 'Brawo! Wszystkie moduły zaliczone, a Twoja własna strona jest gotowa. Pobierz ją i pochwal się światu!'
              : `Świetna robota – moduł „${module.title}” zaliczony.`}
          </p>
          <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-600 dark:text-slate-300">
            Ukończono <strong className="text-slate-900 dark:text-slate-50">{stats.doneModules}/{stats.totalModules}</strong> modułów ·{' '}
            <strong className="text-slate-900 dark:text-slate-50">{stats.doneEx}/{stats.totalEx}</strong> zadań
          </div>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60">
              Zostań tutaj
            </button>
            {nextModule && (
              <button type="button" onClick={onNext} className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-700">
                Moduł {nextModule.number}: {nextModule.title.split(':')[0]} <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
