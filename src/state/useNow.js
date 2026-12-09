import { useEffect, useState } from 'react';

// Aktuálny čas, ktorý sa sám obnovuje (dátum na úvode, „Aktualizované pred …“, „Zajtra“).
export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs);
    const onVisible = () => document.visibilityState === 'visible' && setNow(new Date());
    document.addEventListener('visibilitychange', onVisible);
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVisible); };
  }, [intervalMs]);
  return now;
}

export const formatToday = (d) => d.toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric', year: 'numeric' });

export const tomorrowLabel = (d) => {
  const t = new Date(d);
  t.setDate(t.getDate() + 1);
  return `Zajtra ${t.toLocaleDateString('sk-SK', { day: 'numeric', month: 'numeric' })}`;
};
