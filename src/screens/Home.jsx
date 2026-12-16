import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import Header from '../components/Header.jsx';
import { trips, delayMinutes, lastConnection, DEMO_TIME } from '../../shared/data.js';
import { useNow } from '../state/useNow.js';
import { useLang } from '../i18n/index.jsx';
import { routeText, formatDelta, formatToday, tomorrowLabel } from '../i18n/format.js';

// 01 – Moja cesta (úvod)
export default function Home({ go, state, onReset, onRevert }) {
  const { t, locale } = useLang();
  const { savedTrips, alerts, claims, delayStage } = state;
  const now = useNow();
  const saved = (id) => savedTrips.find((s) => s.replaces === id);

  const tripText = (x) => `${x.from} ${x.dep} → ${x.to} ${x.arr}`;

  const row = (key, title, note, badge, onOpen) => (
    <li key={key}>
      <Card onClick={onOpen}>
        <div className="card__row">
          <div>
            <p className="card__title">{title}</p>
            {note && <p className="card__sub">{note}</p>}
          </div>
          {badge}
        </div>
      </Card>
    </li>
  );

  const statusBadge = (x) => <Badge tone={{ cancelled: 'danger', delayed: 'warning', ontime: 'success' }[x.status]}>{t(`status.${x.status}`)}</Badge>;

  // Uložená nová cesta nahradí pôvodnú kartu; dá sa vrátiť späť.
  const savedRow = (s) => (
    <li key={s.replaces}>
      <Card>
        <div className="card__row">
          <div>
            <p className="card__title">{routeText(s, t)}</p>
            <p className="card__sub">{t('home.instead', { dep: trips[s.replaces].dep, delta: formatDelta(s.deltaMin) })}</p>
          </div>
          <Badge tone="success">{t('home.newTrip')}</Badge>
        </div>
        {/* Nárok za pôvodný spoj zostáva dostupný aj po výbere novej cesty. */}
        <div className="card__links">
          <button type="button" className="link link--inline" onClick={() => go('rights', { kind: s.replaces })}>{t('common.rights')}</button>
          <button type="button" className="link link--inline" onClick={() => onRevert(s.replaces)}>{t('home.revert')}</button>
        </div>
      </Card>
    </li>
  );

  const minutes = delayMinutes(delayStage);
  const delayedNote = minutes == null ? t('home.delayUnknown') : t('home.delayEstimate', { min: minutes });

  return (
    <main className="screen">
      <Header />
      <section className="screen__content">
        <p className="muted">{t('common.today')} · {formatToday(now, locale)} · {t('home.demoTime', { time: DEMO_TIME })}</p>
        <h1 className="title" tabIndex={-1}>{t('home.title')}</h1>
        <ul className="list">
          {saved('cancelled') ? savedRow(saved('cancelled')) : row('c', tripText(trips.cancelled), null, statusBadge(trips.cancelled), () => go('cancelled'))}
          {saved('delayed')
            ? savedRow(saved('delayed'))
            : row('d', tripText(trips.delayed), alerts.delayed ? `${delayedNote} · ${t('home.alertOn')}` : delayedNote, statusBadge(trips.delayed), () => go('delayed'))}
          {row('t', `${tomorrowLabel(now, locale, t)} · ${tripText(trips.tomorrow)}`, null, statusBadge(trips.tomorrow), () => go('tomorrow'))}
          {row('l', t('home.last'),
            `${t('home.lastNote', lastConnection)}${alerts.last ? ` · ${t('home.alertOn')}` : ''}`,
            statusBadge(lastConnection), () => go('last'))}
        </ul>
        {claims.length > 0 && (
          <button type="button" className="link" onClick={() => go('claims')}>
            {t('home.claimsLink', { n: claims.length })}
          </button>
        )}
      </section>
      <footer className="screen__footer">
        <button type="button" className="link link--quiet" onClick={onReset}>{t('home.reset')}</button>
      </footer>
    </main>
  );
}
