import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { rightIds } from '../../shared/data.js';
import { entitlementFor, canClaim } from '../../shared/logic.js';
import { useLang } from '../i18n/index.jsx';
import { tierLabel, tierDetail } from '../i18n/format.js';

// 06 / 06b – Čo mi patrí (zrušený spoj, meškajúci spoj, zrušený posledný spoj)
// Nárok sa dá pripraviť len vtedy, keď naň cestujúci má právo, a len raz na jednu cestu.
export default function Rights({ go, back, kind, state, openClaim }) {
  const { t } = useLang();
  const mine = entitlementFor(state, kind);
  const check = canClaim(state, kind);

  let actions;
  if (check.ok) actions = <Button onClick={() => go('documents', { kind })}>{t('rights.saveDocs')}</Button>;
  else if (check.reason === 'exists') actions = <Button onClick={() => openClaim(check.claim)}>{t('rights.showClaim', { id: check.claim.id })}</Button>;
  else actions = <Button variant="secondary" onClick={back}>{t('common.back')}</Button>;

  return (
    <Screen title={t('rights.title')} onBack={back} actions={actions}>
      <p className="muted">{t(`rights.sub.${kind}`)}</p>
      <Card>
        <p className="eyebrow">{t('rights.now')}</p>
        <p className="card__title">{tierLabel(mine, t)}</p>
        <p className="card__sub">{tierDetail(mine, t)}</p>
        {check.reason === 'notEligible' && <p className="card__note" role="note">{t(`rights.why.${mine.tier}`)}</p>}
        {check.reason === 'exists' && <p className="card__note" role="note">{t('rights.exists', { id: check.claim.id })}</p>}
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
