import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { useNow, tomorrowLabel } from '../state/useNow.js';

// Detail zajtrajšieho spoja (bez problému)
export default function Tomorrow({ back, home }) {
  const now = useNow();
  return (
    <Screen
      title="Zajtrajší spoj"
      onBack={back}
      actions={<Button variant="secondary" onClick={home}>Na hlavnú</Button>}
    >
      <Card>
        <p className="card__title">{tomorrowLabel(now)} · Žilina 07:20 → Košice 10:50</p>
        <p style={{ margin: '8px 0 0' }}><Badge tone="success">Včas</Badge></p>
        <p className="card__sub">Žiadne hlásenia o meškaní ani zrušení.</p>
      </Card>
    </Screen>
  );
}
