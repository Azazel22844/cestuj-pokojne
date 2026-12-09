import { useState } from 'react';
import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { documents } from '../../shared/data.js';

// 07 – Moje práva a doklady
export default function Documents({ back, onClaim }) {
  const [checked, setChecked] = useState({});
  const [busy, setBusy] = useState(false);
  const selected = documents.filter((d) => checked[d]);

  const submit = async () => {
    setBusy(true);
    await onClaim(selected);
  };

  return (
    <Screen
      title="Moje práva a doklady"
      onBack={back}
      actions={<Button onClick={submit} disabled={busy}>Pripraviť nárok</Button>}
    >
      <Card>
        <fieldset className="fieldset">
          <legend className="muted">Označte doklady, ktoré máte</legend>
          {documents.map((d) => (
            <label key={d} className="check">
              <input
                type="checkbox"
                checked={!!checked[d]}
                onChange={(e) => setChecked({ ...checked, [d]: e.target.checked })}
              />
              <span>{d}</span>
            </label>
          ))}
        </fieldset>
      </Card>
      <p className="muted">Môžete pokračovať aj bez dokladov – doplníte ich neskôr.</p>
    </Screen>
  );
}
