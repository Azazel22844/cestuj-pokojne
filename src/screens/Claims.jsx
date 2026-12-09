import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { formatDate } from '../claimText.js';

// História nárokov
export default function Claims({ state, back, home, openClaim }) {
  const claims = [...state.claims].reverse();
  return (
    <Screen title="Moje nároky" onBack={back} actions={<Button variant="secondary" onClick={home}>Na hlavnú</Button>}>
      {claims.length === 0 ? (
        <p className="lead">Zatiaľ nemáte žiadne nároky.</p>
      ) : (
        <ul className="list">
          {claims.map((c) => (
            <li key={c.id}>
              <Card onClick={() => openClaim(c)}>
                <p className="card__title">{c.id}</p>
                <p className="card__sub">{c.label} · {formatDate(c.createdAt)}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  );
}
