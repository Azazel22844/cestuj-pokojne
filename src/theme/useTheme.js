import { useCallback, useEffect, useState } from 'react';

// Téma: „light“ alebo „dark“. Predvolene podľa systému (prefers-color-scheme);
// ručná voľba sa pamätá v localStorage a má prednosť pred systémom.
const KEY = 'cestuj-pokojne-theme';
const media = () => (typeof window !== 'undefined' && window.matchMedia
  ? window.matchMedia('(prefers-color-scheme: dark)') : null);

function readStored() {
  try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'dark' ? v : null; } catch { return null; }
}

export function initialTheme() {
  return readStored() || (media()?.matches ? 'dark' : 'light');
}

export function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export default function useTheme() {
  const [theme, setThemeState] = useState(initialTheme);

  useEffect(() => { applyTheme(theme); }, [theme]);

  // Kým používateľ nevybral tému ručne, sleduje sa zmena v systéme.
  useEffect(() => {
    const m = media();
    if (!m) return undefined;
    const onChange = (e) => { if (!readStored()) setThemeState(e.matches ? 'dark' : 'light'); };
    m.addEventListener?.('change', onChange);
    return () => m.removeEventListener?.('change', onChange);
  }, []);

  const toggle = useCallback(() => {
    setThemeState((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(KEY, next); } catch { /* súkromný režim – voľba sa nezapamätá */ }
      return next;
    });
  }, []);

  return { theme, toggle };
}
