import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { account } from './konto/index.js';
import './index.css';

const render = () =>
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );

// Gość nie czeka na nic. Czekamy (najwyżej 2 s) tylko wtedy, gdy uczeń właśnie się logował albo był tu zalogowany.
const wait = account.expected;
const started = account.start();
if (wait) Promise.race([started, new Promise((r) => setTimeout(r, 2000))]).then(render);
else render();
