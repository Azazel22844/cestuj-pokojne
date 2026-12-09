import { useState, useCallback, useRef } from 'react';
import Toast from './components/Toast.jsx';
import OfflineBanner from './components/OfflineBanner.jsx';
import Notification from './components/Notification.jsx';
import { useAppState } from './state/useAppState.js';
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

export default function App() {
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
    const t = trip.route.match(/(\d{2}:\d{2}) → .*?(\d{2}:\d{2})/);
    setNotice({
      id: Date.now(),
      title: 'Nová cesta je uložená',
      body: t
        ? `${trip.route}. Odchod o ${t[1]}, príchod o ${t[2]}. Pripomenieme vám ho 15 minút vopred.`
        : `${trip.route}. Pripomenieme vám odchod 15 minút vopred.`,
    });
  };

  const claimReady = async (kind, documents) => {
    const claim = await store.createClaim(kind, documents);
    setStack([{ name: 'home' }, { name: 'claim', claim }]);
    showToast('Nárok je pripravený.');
  };

  const resetDemo = async () => {
    await store.reset();
    home();
    showToast('Demo údaje boli obnovené.');
  };

  if (!ready) return <div className="app"><p className="muted loading" role="status">Načítavam…</p></div>;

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
    default: view = <Home go={go} state={state} onReset={resetDemo} />;
  }

  return (
    <div className="app">
      <OfflineBanner online={online} />
      {view}
      <Toast message={toast} />
      <Notification notice={notice} onClose={closeNotice} />
    </div>
  );
}
