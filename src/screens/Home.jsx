import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { trips, delayMinutes } from '../../shared/data.js';
import { useNow, formatToday, tomorrowLabel } from '../state/useNow.js';

function TripRow({ trip, note, onOpen, extra }) {
  return (
    <li>
      <Card onClick={onOpen}>
        <div className="card__row">
          <div>
            <p className="card__title">{trip.route}</p>
            {note && <p className="card__sub">{note}</p>}
          </div>
          {trip.status && <Badge tone={trip.tone}>{trip.status}</Badge>}
          {extra}
        </div>
      </Card>
    </li>
  );
}

// 01 – Moja cesta (úvod)
export default function Home({ go, state, onReset }) {
  const { savedTrips, alerts, claims, delayStage } = state;
  const now = useNow();
  const tomorrowTrip = { ...trips.tomorrow, route: `${tomorrowLabel(now)} · Žilina 07:20 → Košice 10:50` };
  const saved = (id) => savedTrips.find((s) => s.replaces === id);

  const savedRow = (s) => (
    <li key={s.replaces}>
      <Card>
        <div className="card__row">
          <div>
            <p className="card__title">{s.route}</p>
            <p className="card__sub">{s.note}</p>
          </div>
          <Badge tone="success">Nová cesta</Badge>
        </div>
      </Card>
    </li>
  );

  const minutes = delayMinutes(delayStage);
  const delayedNote = minutes == null ? 'Odhad zdržať neznámy' : `Odhad meškania ${minutes} min`;

  return (
    <main className="screen">
      <header className="screen__header" />
      <section className="screen__content">
        <p className="muted">Dnes · {formatToday(now)}</p>
        <h1 className="title" tabIndex={-1}>Moja cesta</h1>
        <ul className="list">
          {saved('cancelled') ? savedRow(saved('cancelled')) : <TripRow trip={trips.cancelled} onOpen={() => go('cancelled')} />}
          {saved('delayed')
            ? savedRow(saved('delayed'))
            : <TripRow trip={trips.delayed} note={alerts.delayed ? `${delayedNote} · upozornenie zapnuté` : delayedNote} onOpen={() => go('delayed')} />}
          <TripRow trip={tomorrowTrip} onOpen={() => go('tomorrow')} />
          <TripRow
            trip={trips.last}
            onOpen={() => go('last')}
            extra={alerts.last ? <Badge tone="success">Upozornenie</Badge> : null}
          />
        </ul>
        {claims.length > 0 && (
          <button type="button" className="link" onClick={() => go('claims')}>
            Moje nároky ({claims.length})
          </button>
        )}
      </section>
      <footer className="screen__footer">
        <button type="button" className="link link--quiet" onClick={onReset}>Obnoviť demo údaje</button>
      </footer>
    </main>
  );
}
