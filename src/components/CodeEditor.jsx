import { useMemo } from 'react';
import CodeMirror, { EditorView } from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { vscodeDark } from '@uiw/codemirror-theme-vscode';

const baseTheme = EditorView.theme({
  '&': { height: '100%', fontSize: '14px' },
  '.cm-scroller': { fontFamily: '"JetBrains Mono", Consolas, "Courier New", monospace', lineHeight: '1.6' },
  '.cm-content': { paddingBottom: '40px' },
  '.cm-gutters': { borderRight: '1px solid #2b2b2b' },
});

export default function CodeEditor({ value, onChange, lang = 'html', wrap = true }) {
  const extensions = useMemo(() => {
    const ext = [lang === 'css' ? css() : html({ autoCloseTags: true, matchClosingTags: true }), baseTheme];
    if (wrap) ext.push(EditorView.lineWrapping);
    return ext;
  }, [lang, wrap]);

  return (
    <CodeMirror
      value={value}
      onChange={onChange}
      theme={vscodeDark}
      extensions={extensions}
      height="100%"
      className="h-full"
      basicSetup={{
        lineNumbers: true,
        foldGutter: true,
        highlightActiveLine: true,
        highlightActiveLineGutter: true,
        autocompletion: true,
        bracketMatching: true,
        closeBrackets: true,
        indentOnInput: true,
        tabSize: 2,
      }}
      aria-label={`Edytor kodu ${lang.toUpperCase()}`}
    />
  );
}
