import { useCallback, useEffect, useRef, useState } from 'react';

// Navigácia medzi obrazovkami prepojená s históriou prehliadača.
// Každá obrazovka je jeden záznam v histórii (adresa #nazov), takže systémové „Späť“
// (Android, gesto v Safari, tlačidlo prehliadača) vráti na predchádzajúcu obrazovku
// a aplikáciu nezatvorí. Zásobník obrazoviek sa ukladá do history.state.

const HOME = [{ name: 'home' }];
const urlFor = (stack) => {
  const top = stack[stack.length - 1];
  const base = window.location.pathname + window.location.search;
  return top.name === 'home' ? base : `${base}#${top.name}`;
};
const readStack = (st) => (Array.isArray(st?.stack) && st.stack.length ? st.stack : HOME);

export function useNav() {
  const [stack, setStack] = useState(() => readStack(window.history.state));
  const stackRef = useRef(stack);
  stackRef.current = stack;
  // Akcia, ktorá sa vykoná po návrate v histórii (napr. „Na hlavnú“ a potom otvoriť nárok).
  const pending = useRef(null);

  useEffect(() => {
    // Prvý záznam: úvodná obrazovka (pri obnovení stránky sa zachová posledný zásobník).
    window.history.replaceState({ stack: stackRef.current }, '', urlFor(stackRef.current));
    const onPop = (e) => {
      const next = readStack(e.state);
      stackRef.current = next;
      setStack(next);
      const p = pending.current;
      pending.current = null;
      if (p) p(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const push = useCallback((next) => {
    window.history.pushState({ stack: next }, '', urlFor(next));
    stackRef.current = next;
    setStack(next);
  }, []);

  const go = useCallback((name, params = {}) => push([...stackRef.current, { name, ...params }]), [push]);

  const back = useCallback(() => {
    if (stackRef.current.length > 1) window.history.back();
  }, []);

  // Návrat na úvod (vymaže obrazovky z histórie); `then` sa zavolá po návrate.
  const home = useCallback((then) => {
    const n = stackRef.current.length - 1;
    const after = typeof then === 'function' ? then : null;
    if (n > 0) {
      pending.current = after;
      window.history.go(-n);
    } else if (after) {
      after(stackRef.current);
    }
  }, []);

  // Úvod + ďalšie obrazovky nad ním (napr. po vytvorení nároku: úvod → nárok).
  const resetTo = useCallback((...screens) => home(() => push([...HOME, ...screens])), [home, push]);

  return { screen: stack[stack.length - 1], depth: stack.length, go, back, home, resetTo };
}
