import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { alternatives } from '../../shared/data.js';

// 04 – Potvrdiť cestu (rovnaká logika v oboch scenároch)
export default function Confirm({ back, kind, optionId, onConfirm }) {
  const data = alternatives[kind];
  const option = data.options.find((o) => o.id === optionId);

  return (
    <Screen
      title="Potvrdiť cestu"
      onBack={back}
      actions={<Button onClick={() => onConfirm({ ...option.saved, replaces: data.replaces })}>Použiť túto cestu</Button>}
    >
      <Card>
        <p className="card__title">{option.route}</p>
        <p className="card__sub">{option.info}</p>
      </Card>
      <p className="muted">Po potvrdení sa nová cesta uloží do zoznamu „Moja cesta“.</p>
    </Screen>
  );
}
