import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';

// 02 – Spoj zrušený (scenár A, problémový stav)
export default function Cancelled({ go, back }) {
  return (
    <Screen
      title="Spoj zrušený"
      onBack={back}
      actions={
        <>
          <Button onClick={() => go('alternatives', { kind: 'cancelled' })}>Zobraziť alternatívy</Button>
          <Button variant="secondary" onClick={() => go('rights', { kind: 'cancelled' })}>Čo mi patrí?</Button>
        </>
      }
    >
      <p className="muted">Košice 15:10 → Žilina 18:40</p>
      <p className="lead">Príčina: dopravca neuviedol</p>
      <Card>
        <Badge tone="danger">Zrušený</Badge>
        <p className="card__sub">Aktualizované pred 3 min · zdroj: dopravca</p>
      </Card>
    </Screen>
  );
}
