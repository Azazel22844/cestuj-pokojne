import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { alternatives, delayMinutes } from '../../shared/data.js';
import { useLang } from '../i18n/index.jsx';
import { routeText, optionInfo } from '../i18n/format.js';

// 04 – Potvrdiť cestu (rovnaká logika v oboch scenároch)
export default function Confirm({ back, kind, optionId, onConfirm, state }) {
  const { t } = useLang();
  const delayMin = kind === 'delayed' ? delayMinutes(state.delayStage) : null;
  const data = alternatives[kind];
  const o = data.options.find((x) => x.id === optionId);
  const { mode, from, dep, to, arr, deltaMin, transfers } = o;

  return (
    <Screen
      title={t('confirm.title')}
      onBack={back}
      actions={<Button onClick={() => onConfirm({ mode, from, dep, to, arr, deltaMin, transfers, replaces: data.replaces })}>{t('confirm.use')}</Button>}
    >
      <Card>
        <p className="card__title">{routeText(o, t)}</p>
        <p className="card__sub">{optionInfo(o, t, delayMin)}</p>
      </Card>
      <p className="muted">{t('confirm.hint')}</p>
    </Screen>
  );
}
