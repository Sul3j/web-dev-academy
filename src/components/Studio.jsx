import { useState } from 'react';
import { Columns2, Download, Monitor, RotateCcw, Rows2, Smartphone, Tablet } from 'lucide-react';
import CodeEditor from './CodeEditor';
import LivePreview from './LivePreview';
import { buildExportDocument, downloadFile } from '../lib/buildDocument';

const DEVICES = [
  { id: 'desktop', label: 'Komputer', icon: Monitor, width: '100%' },
  { id: 'tablet', label: 'Tablet (768px)', icon: Tablet, width: '768px' },
  { id: 'phone', label: 'Telefon (375px)', icon: Smartphone, width: '375px' },
];

function FileTab({ active, onClick, label, color }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2 border-t-2 px-4 py-2 font-mono text-[13px] transition ${
        active ? 'border-indigo-400 bg-editor-bg text-white' : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-slate-200'
      }`}
    >
      <span className={`h-2 w-2 rounded-full ${color}`} />
      {label}
    </button>
  );
}

function ToolButton({ onClick, title, children, active }) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      aria-label={title}
      className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs transition ${
        active ? 'bg-white/15 text-white' : 'text-slate-400 hover:bg-white/10 hover:text-white'
      }`}
    >
      {children}
    </button>
  );
}

export default function Studio({
  html,
  css,
  onChange,
  tab,
  onTabChange,
  onReset,
  downloadName = 'index.html',
  pageTitle = 'Moja strona',
  defaultLayout = 'stack',
  className = '',
}) {
  const [layout, setLayout] = useState(defaultLayout);
  const [device, setDevice] = useState('desktop');
  const deviceWidth = DEVICES.find((d) => d.id === device).width;

  const handleDownload = () => downloadFile(downloadName, buildExportDocument(html, css, pageTitle));

  return (
    <div className={`flex min-h-0 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-editor-panel shadow-xl ${className}`}>
      {/* Pasek narzędzi w stylu VS Code */}
      <div className="flex items-center justify-between gap-2 border-b border-black/40 bg-editor-tab pr-2">
        <div className="flex">
          <FileTab active={tab === 'html'} onClick={() => onTabChange('html')} label="index.html" color="bg-orange-400" />
          <FileTab active={tab === 'css'} onClick={() => onTabChange('css')} label="style.css" color="bg-sky-400" />
        </div>
        <div className="flex items-center gap-0.5">
          <ToolButton onClick={() => setLayout(layout === 'stack' ? 'split' : 'stack')} title={layout === 'stack' ? 'Edytor i podgląd obok siebie' : 'Edytor nad podglądem'}>
            {layout === 'stack' ? <Columns2 size={15} /> : <Rows2 size={15} />}
          </ToolButton>
          {onReset && (
            <ToolButton onClick={onReset} title="Przywróć kod startowy">
              <RotateCcw size={15} />
            </ToolButton>
          )}
          <ToolButton onClick={handleDownload} title="Pobierz stronę jako plik .html">
            <Download size={15} />
            <span className="hidden sm:inline">Pobierz</span>
          </ToolButton>
        </div>
      </div>

      <div className={`grid min-h-0 flex-1 ${layout === 'split' ? 'grid-cols-1 grid-rows-2 md:grid-cols-2 md:grid-rows-1' : 'grid-rows-2'}`}>
        {/* Edytor */}
        <div className="min-h-0 overflow-hidden bg-editor-bg">
          {tab === 'html' ? (
            <CodeEditor key="html" lang="html" value={html} onChange={(v) => onChange({ html: v, css })} />
          ) : (
            <CodeEditor key="css" lang="css" value={css} onChange={(v) => onChange({ html, css: v })} />
          )}
        </div>

        {/* Podgląd */}
        <div className={`flex min-h-0 flex-col ${layout === 'split' ? 'border-t border-black/40 md:border-l md:border-t-0' : 'border-t border-black/40'}`}>
          <div className="flex items-center justify-between gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1.5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Podgląd na żywo
            </div>
            <div className="flex items-center gap-0.5 rounded-lg bg-white dark:bg-slate-900 p-0.5 shadow-sm">
              {DEVICES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDevice(d.id)}
                  title={d.label}
                  aria-label={d.label}
                  aria-pressed={device === d.id}
                  className={`rounded-md p-1.5 transition ${device === d.id ? 'bg-indigo-600 text-white' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
                >
                  <d.icon size={14} />
                </button>
              ))}
            </div>
          </div>
          <div className="min-h-0 flex-1">
            <LivePreview html={html} css={css} width={deviceWidth} />
          </div>
        </div>
      </div>
    </div>
  );
}
