// Lista zadań do panelu szybkie-kursiki. Po zmianie zadań (id zadań nie zmieniamy):
// node scripts/lista-zadan.mjs > ~/szybkie-kursiki/students/catalog/web-dev-academy.json
import { createServer } from 'vite';

const vite = await createServer({ server: { middlewareMode: true, open: false, hmr: false, ws: false }, appType: 'custom', logLevel: 'error' });
const { modules } = await vite.ssrLoadModule('/src/data/modules/index.js');
console.log(JSON.stringify(Object.fromEntries(modules.flatMap((m) => m.exercises.map((e) => [e.id, `${m.number}. ${m.title}: ${e.title}`]))), null, 1));
await vite.close();
