import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // Edytor kodu (CodeMirror) w osobnym pliku – szybsze pierwsze ładowanie i lepszy cache
        manualChunks: {
          codemirror: ['@uiw/react-codemirror', '@codemirror/lang-html', '@codemirror/lang-css', '@uiw/codemirror-theme-vscode'],
          react: ['react', 'react-dom'],
        },
      },
    },
  },
});
