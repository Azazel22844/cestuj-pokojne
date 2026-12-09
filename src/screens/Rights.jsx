import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { rightIds, entitlement, delayMinutes } from '../../shared/data.js';
import { useLang } from '../i18n/index.jsx';
import { tierLabel, tierDetail } from '../i18n/format.js';

// 06 / 06b – Čo mi patrí
export default function Rights({ go, back, kind, state }) {
  const { t } = useLang();
  const mine = entitlement(kind, kind === 'delayed' ? delayMinutes(state.delayStage) : null);

  return (
    <Screen
      title={t('rights.title')}
      onBack={back}
      actions={<Button onClick={() => go('documents', { kind })}>{t('rights.saveDocs')}</Button>}
    >
      <p className="muted">{t(kind === 'delayed' ? 'rights.subDelayed' : 'rights.subCancelled')}</p>
      <Card>
        <p className="eyebrow">{t('rights.now')}</p>
        <p className="card__title">{tierLabel(mine, t)}</p>
        <p className="card__sub">{tierDetail(mine, t)}</p>
      </Card>
      <ul className="list">
        {rightIds[kind].map((id) => (
          <li key={id}>
            <Card>
              <p className="card__title">{t(`right.${id}.title`)}</p>
              <p className="card__sub">{t(`right.${id}.cond`)}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
