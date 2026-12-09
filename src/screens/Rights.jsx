import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { rights, entitlement, delayMinutes } from '../../shared/data.js';

// 06 / 06b – Čo mi patrí
export default function Rights({ go, back, kind, state }) {
  const items = rights[kind] ?? rights.cancelled;
  const mine = entitlement(kind, kind === 'delayed' ? delayMinutes(state.delayStage) : null);

  return (
    <Screen
      title="Čo mi patrí"
      onBack={back}
      actions={<Button onClick={() => go('documents', { kind })}>Uložiť doklady a pripraviť nárok</Button>}
    >
      <p className="muted">
        {kind === 'delayed' ? 'Pri meškaní spoja Poprad → Košice' : 'Dnes už nič nejde do Žiliny'}
      </p>
      <Card>
        <p className="eyebrow">Váš nárok teraz</p>
        <p className="card__title">{mine.label}</p>
        <p className="card__sub">{mine.detail}</p>
      </Card>
      <ul className="list">
        {items.map((r) => (
          <li key={r.title}>
            <Card>
              <p className="card__title">{r.title}</p>
              <p className="card__sub">{r.condition}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
