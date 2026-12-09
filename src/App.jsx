import { useState, useCallback, useRef } from 'react';
import Toast from './components/Toast.jsx';
import OfflineBanner from './components/OfflineBanner.jsx';
import Notification from './components/Notification.jsx';
import { useAppState } from './state/useAppState.js';
import { LangProvider, useLang } from './i18n/index.jsx';
import { routeText } from './i18n/format.js';
import Home from './screens/Home.jsx';
import Cancelled from './screens/Cancelled.jsx';
import Delayed from './screens/Delayed.jsx';
import Alternatives from './screens/Alternatives.jsx';
import Confirm from './screens/Confirm.jsx';
import LastConnection from './screens/LastConnection.jsx';
import Tomorrow from './screens/Tomorrow.jsx';
import Rights from './screens/Rights.jsx';
import Documents from './screens/Documents.jsx';
import Claim from './screens/Claim.jsx';
import Claims from './screens/Claims.jsx';

function Main() {
  const { t } = useLang();
  const store = useAppState();
  const { state, online, ready } = store;

  // Zásobník obrazoviek: umožňuje vždy ísť „Späť“; „Na hlavnú“ ho vyresetuje.
  const [stack, setStack] = useState([{ name: 'home' }]);
  const [toast, setToast] = useState('');
  const [notice, setNotice] = useState(null);
  const closeNotice = useCallback(() => setNotice(null), []);
  const toastTimer = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 3500);
  }, []);

  const go = (name, params = {}) => setStack((s) => [...s, { name, ...params }]);
  const back = () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  const home = () => setStack([{ name: 'home' }]);

  const confirmTrip = (trip) => {
    store.saveTrip(trip);
    home();
    // Ukladá sa spoj, text sa prekladá až pri zobrazení (prepnutie jazyka počas zobrazenia).
    setNotice({ id: Date.now(), trip });
  };

  const claimReady = async (kind, documents) => {
    const claim = await store.createClaim(kind, documents);
    setStack([{ name: 'home' }, { name: 'claim', claim }]);
    showToast('toast.claimReady');
  };

  const revertTrip = (replaces) => {
    store.revertTrip(replaces);
    showToast('toast.reverted');
  };

  const resetDemo = async () => {
    await store.reset();
    home();
    showToast('toast.reset');
  };

  if (!ready) return <div className="app"><p className="muted loading" role="status">{t('common.loading')}</p></div>;

  const screen = stack[stack.length - 1];
  const common = { go, back, home, state, showToast, setAlert: store.setAlert };

  let view;
  switch (screen.name) {
    case 'cancelled': view = <Cancelled {...common} />; break;
    case 'delayed': view = <Delayed {...common} refreshDelay={store.refreshDelay} />; break;
    case 'alternatives': view = <Alternatives {...common} kind={screen.kind} />; break;
    case 'confirm': view = <Confirm {...common} kind={screen.kind} optionId={screen.optionId} onConfirm={confirmTrip} />; break;
    case 'last': view = <LastConnection {...common} />; break;
    case 'tomorrow': view = <Tomorrow {...common} />; break;
    case 'rights': view = <Rights {...common} kind={screen.kind} />; break;
    case 'documents': view = <Documents {...common} onClaim={(docs) => claimReady(screen.kind, docs)} />; break;
    case 'claim': view = <Claim {...common} claim={screen.claim} />; break;
    case 'claims': view = <Claims {...common} openClaim={(claim) => go('claim', { claim })} />; break;
    default: view = <Home go={go} state={state} onReset={resetDemo} onRevert={revertTrip} />;
  }

  return (
    <div className="app">
      <OfflineBanner online={online} />
      {view}
      <Toast message={toast ? t(toast) : ''} />
      <Notification
        notice={notice && {
          id: notice.id,
          title: t('notice.title'),
          body: t('notice.body', { route: routeText(notice.trip, t), dep: notice.trip.dep, arr: notice.trip.arr }),
        }}
        onClose={closeNotice}
      />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Main />
    </LangProvider>
  );
}
