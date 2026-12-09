import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { trips } from '../../shared/data.js';
import { useNow } from '../state/useNow.js';
import { useLang } from '../i18n/index.jsx';
import { tomorrowLabel } from '../i18n/format.js';

// Detail zajtrajšieho spoja (bez problému)
export default function Tomorrow({ back, home }) {
  const { t, locale } = useLang();
  const now = useNow();
  const x = trips.tomorrow;
  return (
    <Screen
      title={t('tomorrow.title')}
      onBack={back}
      actions={<Button variant="secondary" onClick={home}>{t('common.home')}</Button>}
    >
      <Card>
        <p className="card__title">{tomorrowLabel(now, locale, t)} · {x.from} {x.dep} → {x.to} {x.arr}</p>
        <p style={{ margin: '8px 0 0' }}><Badge tone="success">{t('status.ontime')}</Badge></p>
        <p className="card__sub">{t('tomorrow.note')}</p>
      </Card>
    </Screen>
  );
}
