import { useEffect, useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import Studio from '../components/Studio';

const SANDBOX_ID = 'sandbox';

const TEMPLATE = {
  html: `<main class="karta">
  <h1>Piaskownica 🧪</h1>
  <p>Tu możesz swobodnie eksperymentować z HTML i CSS.</p>
  <a href="https://developer.mozilla.org/pl/" class="przycisk">Dokumentacja MDN</a>
</main>
`,
  css: `body {
  margin: 0;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Arial, sans-serif;
  background: linear-gradient(135deg, #e0e7ff, #fce7f3);
}

.karta {
  background: white;
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 400px;
}

.przycisk {
  display: inline-block;
  margin-top: 12px;
  padding: 10px 20px;
  background: #4f46e5;
  color: white;
  border-radius: 8px;
  text-decoration: none;
}
`,
};

export default function SandboxPage() {
  const { state, draftRef, saveCode, clearCode } = useProgress();
  const [code, setCode] = useState(() => state.code[SANDBOX_ID] || TEMPLATE);
  const [tab, setTab] = useState('html');

  useEffect(() => {
    const t = setTimeout(() => saveCode(SANDBOX_ID, code), 400);
    return () => clearTimeout(t);
  }, [code, saveCode]);

  useEffect(() => {
    draftRef.current = code.html !== TEMPLATE.html || code.css !== TEMPLATE.css ? { id: SANDBOX_ID, code } : null;
    return () => {
      draftRef.current = null;
    };
  }, [code, draftRef]);

  const reset = () => {
    if (!window.confirm('Przywrócić przykładowy kod piaskownicy?')) return;
    setCode(TEMPLATE);
    clearCode(SANDBOX_ID);
  };

  return (
    <div className="flex flex-col gap-3 p-3 sm:p-4 lg:h-screen">
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <h1 className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            <FlaskConical className="text-indigo-600 dark:text-indigo-400" size={22} /> Piaskownica
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Swobodne eksperymenty bez zadań i testów. Kod zapisuje się automatycznie.</p>
        </div>
      </header>
      <Studio
        html={code.html}
        css={code.css}
        onChange={setCode}
        tab={tab}
        onTabChange={setTab}
        onReset={reset}
        defaultLayout="split"
        downloadName="piaskownica.html"
        pageTitle="Piaskownica"
        className="h-[85vh] lg:h-auto lg:flex-1"
      />
    </div>
  );
}
