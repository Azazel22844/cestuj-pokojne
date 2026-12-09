import Screen from '../components/Screen.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { alternatives } from '../../shared/data.js';

// 03 / 03b – Alternatívy (zrušený aj meškajúci spoj)
export default function Alternatives({ go, back, kind }) {
  const data = alternatives[kind];
  return (
    <Screen title="Alternatívy" onBack={back}>
      <p className="muted">{data.origin}</p>
      <ul className="list">
        {data.options.map((o) => (
          <li key={o.id}>
            <Card onClick={() => go('confirm', { kind, optionId: o.id })}>
              <div className="card__row">
                <p className="card__title">{o.route}</p>
                {o.badge && <Badge tone="neutral">{o.badge}</Badge>}
              </div>
              <p className="card__sub">{o.info}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
