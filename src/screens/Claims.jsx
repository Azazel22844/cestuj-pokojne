import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { useLang } from '../i18n/index.jsx';
import { formatDate, tierLabel } from '../i18n/format.js';

// História nárokov
export default function Claims({ state, back, home, openClaim }) {
  const { t, locale } = useLang();
  const claims = [...state.claims].reverse();
  return (
    <Screen title={t('claims.title')} onBack={back} actions={<Button variant="secondary" onClick={home}>{t('common.home')}</Button>}>
      {claims.length === 0 ? (
        <p className="lead">{t('claims.empty')}</p>
      ) : (
        <ul className="list">
          {claims.map((c) => (
            <li key={c.id}>
              <Card onClick={() => openClaim(c)}>
                <p className="card__title">{c.id}</p>
                <p className="card__sub">{tierLabel(c, t)} · {formatDate(c.createdAt, locale)}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  );
}
