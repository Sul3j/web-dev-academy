import { useEffect, useState } from 'react';
import { buildDocument } from '../lib/buildDocument';

// Bezpieczny podgląd: iframe z sandbox (bez allow-same-origin),
// więc kod ucznia nie ma dostępu do aplikacji ani jej localStorage.
export default function LivePreview({ html, css, width = '100%', delay = 250 }) {
  const [doc, setDoc] = useState(() => buildDocument(html, css));

  useEffect(() => {
    const t = setTimeout(() => setDoc(buildDocument(html, css)), delay);
    return () => clearTimeout(t);
  }, [html, css, delay]);

  return (
    <div className="flex h-full w-full justify-center overflow-auto bg-slate-200/70 dark:bg-slate-800 bg-[radial-gradient(circle,_#cbd5e1_1px,_transparent_1px)] dark:bg-[radial-gradient(circle,_#334155_1px,_transparent_1px)] [background-size:16px_16px]">
      <iframe
        title="Podgląd strony na żywo"
        srcDoc={doc}
        sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
        className="h-full bg-white shadow-sm transition-[width] duration-300"
        style={{ width, maxWidth: '100%', border: 0 }}
      />
    </div>
  );
}
