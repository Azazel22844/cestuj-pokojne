import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import Badge from '../components/Badge.jsx';
import { lastConnection as l } from '../../shared/data.js';
import { useLang } from '../i18n/index.jsx';

// 02b – Posledný spoj dnes (zrušený; dnes už nejde žiadna alternatíva → práva „last“ s nocľahom)
export default function LastConnection({ go, back, home, state, setAlert, showToast }) {
  const { t } = useLang();
  const on = state.alerts.last;
  const toggleAlert = () => {
    setAlert('last', !on);
    showToast(on ? 'toast.alertOff' : 'toast.lastAlertOn');
  };

  return (
    <Screen
      title={t('last.title')}
      onBack={back}
      actions={
        <>
          <Button onClick={toggleAlert} aria-pressed={on}>
            {t(on ? 'delayed.alertOnTurnOff' : 'last.setAlert')}
          </Button>
          <Button variant="secondary" onClick={() => go('rights', { kind: 'last' })}>{t('common.rights')}</Button>
          <Button variant="secondary" onClick={home}>{t('common.home')}</Button>
        </>
      }
    >
      <p className="muted">{l.train} · {l.from} {l.dep} → {l.to} {l.arr}</p>
      <p className="lead">{t('cancelled.reason')}</p>
      <Card>
        <Badge tone="danger">{t('status.cancelled')}</Badge>
        <p className="card__sub">{t('cancelled.updated')}</p>
      </Card>
      <p className="lead">{t('last.lead')}</p>
    </Screen>
  );
}
