import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { downloadClaim, formatDate } from '../claimText.js';

// 08 – Nárok je pripravený
export default function Claim({ claim, back, home, go }) {
  return (
    <Screen
      title="Nárok je pripravený"
      onBack={back}
      actions={
        <>
          <Button onClick={home}>Na hlavnú</Button>
          <Button variant="secondary" onClick={() => downloadClaim(claim)}>Stiahnuť zhrnutie</Button>
          <Button variant="secondary" onClick={() => go('claims')}>Moje nároky</Button>
        </>
      }
    >
      <Card>
        <p className="eyebrow">Číslo nároku</p>
        <p className="card__headline">{claim.id}</p>
        <p className="card__sub">Vytvorené {formatDate(claim.createdAt)}</p>
      </Card>
      <Card>
        <p className="eyebrow">Váš nárok</p>
        <p className="card__title">{claim.label}</p>
        <p className="card__sub">{claim.detail}</p>
      </Card>
      <Card>
        <p className="eyebrow">Priložené doklady</p>
        {claim.documents.length === 0 ? (
          <p className="card__sub">Zatiaľ žiadne – môžete ich doplniť neskôr.</p>
        ) : (
          <ul className="plain">
            {claim.documents.map((d) => <li key={d}><Badge tone="success">✓</Badge> {d}</li>)}
          </ul>
        )}
      </Card>
    </Screen>
  );
}
