// Pomocné funkcie na zobrazenie dát nezávislých od jazyka.

export const routeText = (o, t) =>
  `${o.mode === 'bus' ? `${t('mode.bus')} ` : ''}${o.from} ${o.dep} → ${o.to} ${o.arr}`;

export function formatDelta(min) {
  if (min < 60) return `+${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `+${h} h ${m} min` : `+${h} h`;
}

// Popis alternatívy: typ spojenia · rozdiel oproti pôvodnej ceste.
export function optionInfo(o, t) {
  const delta = formatDelta(o.deltaMin);
  if (o.mode === 'bus') return `${t('alt.replacement')} · ${delta}`;
  const kind = o.transfers > 0 ? t(o.transfers > 1 ? 'alt.transfers' : 'alt.transfer', { n: o.transfers }) : t('alt.direct');
  return `${kind} · ${t('alt.vsOriginal', { delta })}`;
}

export const tierLabel = (c, t) => t(`tier.${c.tier}.label`);
export const tierDetail = (c, t) => t(`tier.${c.tier}.detail`, { minutes: c.minutes });

export const formatDate = (iso, locale) =>
  new Date(iso).toLocaleString(locale, { day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });

export const formatToday = (d, locale) => d.toLocaleDateString(locale, { day: 'numeric', month: 'numeric', year: 'numeric' });

export const tomorrowLabel = (d, locale, t) => {
  const x = new Date(d);
  x.setDate(x.getDate() + 1);
  return `${t('common.tomorrow')} ${x.toLocaleDateString(locale, { day: 'numeric', month: 'numeric' })}`;
};

export function ago(iso, now, t) {
  if (!iso) return null;
  const s = Math.max(0, Math.round((now.getTime() - new Date(iso).getTime()) / 1000));
  return s < 60 ? t('common.agoSec', { n: s }) : t('common.agoMin', { n: Math.round(s / 60) });
}
