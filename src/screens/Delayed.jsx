import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { delayMinutes } from '../../shared/data.js';
import { useNow } from '../state/useNow.js';

const ago = (iso, now) => {
  if (!iso) return null;
  const s = Math.max(0, Math.round((now.getTime() - new Date(iso).getTime()) / 1000));
  return s < 60 ? `pred ${s} s` : `pred ${Math.round(s / 60)} min`;
};

// 05 / 05b – Spoj mešká (scenár B, neštandardný stav s neistotou)
export default function Delayed({ go, back, state, setAlert, refreshDelay, showToast }) {
  const on = state.alerts.delayed;
  const minutes = delayMinutes(state.delayStage);
  const now = useNow(5000);
  const updated = ago(state.delayUpdatedAt, now);

  const toggleAlert = () => {
    setAlert('delayed', !on);
    showToast(on ? 'Upozornenie vypnuté.' : 'Upozornenie zapnuté. Ozveme sa pri zmene.');
  };

  const refresh = async () => {
    await refreshDelay();
    showToast('Odhad meškania bol aktualizovaný.');
  };

  return (
    <Screen
      title="Spoj mešká"
      onBack={back}
      actions={
        <>
          <Button onClick={() => go('alternatives', { kind: 'delayed' })}>Hľadať iné spojenie</Button>
          <Button variant="secondary" onClick={toggleAlert} aria-pressed={on}>
            {on ? 'Upozornenie zapnuté – vypnúť' : 'Čakať a upozorniť ma'}
          </Button>
          <Button variant="secondary" onClick={() => go('rights', { kind: 'delayed' })}>Čo mi patrí?</Button>
        </>
      }
    >
      <p className="muted">Poprad 17:40 → Košice 19:05</p>
      <Card>
        <h2 className="card__headline">{minutes == null ? 'Mešká ? min' : `Mešká ${minutes} min`}</h2>
        {minutes == null ? (
          <>
            <p className="lead">Vieme: odchod zatiaľ nebol potvrdený</p>
            <p className="lead">Nevieme: ako dlho meškanie potrvá</p>
          </>
        ) : (
          <p className="lead">Odhad dopravcu, môže sa ešte zmeniť.</p>
        )}
        {updated && <p className="card__sub">Aktualizované {updated}</p>}
        {on && <p className="card__sub" role="note">Upozornenie je zapnuté – ozveme sa pri zmene.</p>}
      </Card>
      <button type="button" className="link" onClick={refresh}>Obnoviť stav</button>
    </Screen>
  );
}
