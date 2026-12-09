import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import sk from './sk.js';
import en from './en.js';

const dictionaries = { sk, en };
const STORAGE_KEY = 'cestuj-pokojne-lang';
const LangContext = createContext(null);

// Predvolený jazyk je slovenčina; zvolený jazyk sa pamätá v prehliadači.
const initialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved in dictionaries ? saved : 'sk';
  } catch {
    return 'sk';
  }
};

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem(STORAGE_KEY, l); } catch { /* súkromný režim */ }
  }, []);

  const value = useMemo(() => {
    const dict = dictionaries[lang];
    const t = (key, params = {}) => {
      const text = dict[key] ?? sk[key] ?? key;
      return text.replace(/\{(\w+)\}/g, (_, k) => (params[k] ?? `{${k}}`));
    };
    return { lang, setLang, t, locale: lang === 'sk' ? 'sk-SK' : 'en-GB' };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
