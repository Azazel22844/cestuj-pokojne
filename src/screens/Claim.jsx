import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { downloadClaim } from '../claimText.js';
import { useLang } from '../i18n/index.jsx';
import { formatDate, tierLabel, tierDetail } from '../i18n/format.js';

// 08 – Nárok je pripravený
export default function Claim({ claim, back, home, go }) {
  const { t, locale } = useLang();
  return (
    <Screen
      title={t('claim.title')}
      onBack={back}
      actions={
        <>
          <Button onClick={home}>{t('common.home')}</Button>
          <Button variant="secondary" onClick={() => downloadClaim(claim, t, locale)}>{t('claim.download')}</Button>
          <Button variant="secondary" onClick={() => go('claims')}>{t('claim.mine')}</Button>
        </>
      }
    >
      <Card>
        <p className="eyebrow">{t('claim.number')}</p>
        <p className="card__headline">{claim.id}</p>
        <p className="card__sub">{t('claim.created', { date: formatDate(claim.createdAt, locale) })}</p>
      </Card>
      <Card>
        <p className="eyebrow">{t('claim.yours')}</p>
        <p className="card__title">{tierLabel(claim, t)}</p>
        <p className="card__sub">{tierDetail(claim, t)}</p>
      </Card>
      <Card>
        <p className="eyebrow">{t('claim.attached')}</p>
        {claim.documents.length === 0 ? (
          <p className="card__sub">{t('claim.none')}</p>
        ) : (
          <ul className="plain">
            {claim.documents.map((d) => <li key={d}><Badge tone="success">✓</Badge> {t(`doc.${d}`)}</li>)}
          </ul>
        )}
      </Card>
    </Screen>
  );
}
