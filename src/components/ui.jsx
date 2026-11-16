import {
  Accessibility,
  Blocks,
  ClipboardList,
  FolderTree,
  Globe,
  Image,
  Layers,
  Box,
  Boxes,
  CaseSensitive,
  Columns3,
  Crosshair,
  FileCode2,
  Film,
  Frame,
  LayoutGrid,
  LayoutTemplate,
  List,
  MousePointerClick,
  Move,
  Paintbrush,
  PanelTop,
  Pipette,
  Rocket,
  Smartphone,
  Sparkles,
  Table,
  Tags,
  TextCursorInput,
  Type,
  Wand2,
} from 'lucide-react';

export const ICONS = {
  Accessibility,
  Blocks,
  ClipboardList,
  FolderTree,
  Globe,
  Image,
  Layers,
  Box,
  Boxes,
  CaseSensitive,
  Columns3,
  Crosshair,
  FileCode2,
  Film,
  Frame,
  LayoutGrid,
  LayoutTemplate,
  List,
  MousePointerClick,
  Move,
  Paintbrush,
  PanelTop,
  Pipette,
  Rocket,
  Smartphone,
  Sparkles,
  Table,
  Tags,
  TextCursorInput,
  Type,
  Wand2,
};

// Polska odmiana liczebników: plural(4, ['zadanie', 'zadania', 'zadań']) → "4 zadania"
export function plural(n, [one, few, many]) {
  const d = n % 10;
  const dd = n % 100;
  const word = n === 1 ? one : d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? few : many;
  return `${n} ${word}`;
}

export function ModuleIcon({ name, size = 20, className = '' }) {
  const Icon = ICONS[name] || FileCode2;
  return <Icon size={size} className={className} />;
}

export function ProgressBar({ value, className = '', barClass = 'bg-indigo-600', height = 'h-2' }) {
  return (
    <div className={`w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/60 ${height} ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className={`h-full rounded-full transition-all duration-500 ${barClass}`} style={{ width: `${value}%` }} />
    </div>
  );
}

export function ProgressRing({ value, size = 120, stroke = 10, children, trackClass = 'stroke-white/20', barClass = 'stroke-white' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className={trackClass} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
          className={`${barClass} transition-all duration-700`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}
