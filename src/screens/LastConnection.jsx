import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';

// 02b – Posledný spoj dnes (zrušený; nie je žiadna ďalšia alternatíva)
export default function LastConnection({ go, back, home, state, setAlert, showToast }) {
  const on = state.alerts.last;
  const toggleAlert = () => {
    setAlert('last', !on);
    showToast(on ? 'Upozornenie vypnuté.' : 'Upozornenie zapnuté. Dáme vedieť, ak sa objaví nový spoj.');
  };

  return (
    <Screen
      title="Posledný spoj dnes"
      onBack={back}
      actions={
        <>
          <Button onClick={toggleAlert} aria-pressed={on}>
            {on ? 'Upozornenie zapnuté – vypnúť' : 'Nastaviť upozornenie'}
          </Button>
          <Button variant="secondary" onClick={() => go('rights', { kind: 'cancelled' })}>Čo mi patrí?</Button>
          <Button variant="secondary" onClick={home}>Na hlavnú</Button>
        </>
      }
    >
      <p className="muted">R 521 · Žilina 21:15 → Košice 00:45</p>
      <p className="lead">Príčina: dopravca neuviedol</p>
      <Card>
        <Badge tone="danger">Zrušený</Badge>
        <p className="card__sub">Aktualizované pred 3 min · zdroj: dopravca</p>
      </Card>
      <p className="lead">Dnes už nejde ďalší spoj. Môžete si nastaviť upozornenie alebo zistiť svoje práva.</p>
    </Screen>
  );
}
