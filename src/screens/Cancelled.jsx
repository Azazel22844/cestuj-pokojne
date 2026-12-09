import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { trips } from '../../shared/data.js';
import { useLang } from '../i18n/index.jsx';

// 02 – Spoj zrušený (scenár A, problémový stav)
export default function Cancelled({ go, back }) {
  const { t } = useLang();
  const x = trips.cancelled;
  return (
    <Screen
      title={t('cancelled.title')}
      onBack={back}
      actions={
        <>
          <Button onClick={() => go('alternatives', { kind: 'cancelled' })}>{t('cancelled.alternatives')}</Button>
          <Button variant="secondary" onClick={() => go('rights', { kind: 'cancelled' })}>{t('common.rights')}</Button>
        </>
      }
    >
      <p className="muted">{x.from} {x.dep} → {x.to} {x.arr}</p>
      <p className="lead">{t('cancelled.reason')}</p>
      <Card>
        <Badge tone="danger">{t('status.cancelled')}</Badge>
        <p className="card__sub">{t('cancelled.updated')}</p>
      </Card>
    </Screen>
  );
}
