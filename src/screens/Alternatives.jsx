import Screen from '../components/Screen.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { alternatives, delayMinutes } from '../../shared/data.js';
import { useLang } from '../i18n/index.jsx';
import { routeText, optionInfo } from '../i18n/format.js';

// 03 / 03b – Alternatívy (zrušený aj meškajúci spoj)
export default function Alternatives({ go, back, kind, state }) {
  const { t } = useLang();
  const data = alternatives[kind];
  // Pri známom meškaní porovnávame s meškajúcim vlakom, nie s cestovným poriadkom.
  const delayMin = kind === 'delayed' ? delayMinutes(state.delayStage) : null;
  return (
    <Screen title={t('alt.title')} onBack={back}>
      <p className="muted">{t(kind === 'delayed' ? 'alt.originDelayed' : 'alt.originCancelled', { dep: data.original.dep, arr: data.original.arr })}</p>
      <ul className="list">
        {data.options.map((o) => (
          <li key={o.id}>
            <Card onClick={() => go('confirm', { kind, optionId: o.id })}>
              <div className="card__row">
                <p className="card__title">{routeText(o, t)}</p>
                {o.badge && <Badge tone="neutral">{t(`alt.badge.${o.badge}`)}</Badge>}
              </div>
              <p className="card__sub">{optionInfo(o, t, delayMin)}</p>
            </Card>
          </li>
        ))}
      </ul>
    </Screen>
  );
}
