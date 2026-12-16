import Screen from '../components/Screen.jsx';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import { delayMinutes, trips } from '../../shared/data.js';
import { useNow } from '../state/useNow.js';
import { useLang } from '../i18n/index.jsx';
import { ago } from '../i18n/format.js';

// 05 / 05b – Spoj mešká (scenár B, neštandardný stav s neistotou)
export default function Delayed({ go, back, state, setAlert, refreshDelay, showToast }) {
  const { t } = useLang();
  const on = state.alerts.delayed;
  const minutes = delayMinutes(state.delayStage);
  const now = useNow(5000);
  const updated = ago(state.delayUpdatedAt, now, t);
  const x = trips.delayed;

  const toggleAlert = () => {
    setAlert('delayed', !on);
    showToast(on ? 'toast.alertOff' : 'toast.alertOn');
  };

  const refresh = async () => {
    await refreshDelay();
    showToast('toast.delayUpdated');
  };

  return (
    <Screen
      title={t('delayed.title')}
      onBack={back}
      actions={
        <>
          <Button onClick={() => go('alternatives', { kind: 'delayed' })}>{t('delayed.findOther')}</Button>
          <Button variant="secondary" onClick={toggleAlert} aria-pressed={on}>
            {t(on ? 'delayed.alertOnTurnOff' : 'delayed.waitNotify')}
          </Button>
          <Button variant="secondary" onClick={() => go('rights', { kind: 'delayed' })}>{t('common.rights')}</Button>
        </>
      }
    >
      <p className="muted">{x.from} {x.dep} → {x.to} {x.arr}</p>
      <Card>
        <h2 className="card__headline">
          {minutes == null ? (
            <>
              {/* Vizuálne „? min“; čítačka obrazovky prečíta zrozumiteľný text namiesto otáznika. */}
              <span aria-hidden="true">{t('delayed.headlineUnknown')}</span>
              <span className="sr-only">{t('delayed.headlineUnknownSr')}</span>
            </>
          ) : t('delayed.headline', { min: minutes })}
        </h2>
        {minutes == null ? (
          <>
            <p className="lead">{t('delayed.know')}</p>
            <p className="lead">{t('delayed.dontKnow')}</p>
          </>
        ) : (
          <p className="lead">{t('delayed.estimate')}</p>
        )}
        {updated && <p className="card__sub">{t('delayed.updated', { ago: updated })}</p>}
        {on && <p className="card__sub" role="note">{t('delayed.alertNote')}</p>}
      </Card>
      <button type="button" className="link" onClick={refresh}>{t('delayed.refresh')}</button>
    </Screen>
  );
}
