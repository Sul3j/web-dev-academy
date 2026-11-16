import { useEffect, useState } from 'react';

// Minimalny router oparty na hash (#/modul/m1/2) – działa bez konfiguracji serwera.
function parse() {
  const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  return { page: parts[0] || 'home', params: parts.slice(1) };
}

export function useHashRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => {
      setRoute(parse());
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

export function navigate(path) {
  const target = '#/' + path.replace(/^#?\/?/, '');
  if (window.location.hash !== target) window.location.hash = target;
}
