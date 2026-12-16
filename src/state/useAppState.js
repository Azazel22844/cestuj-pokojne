import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { initialState } from '../../shared/data.js';
import * as logic from '../../shared/logic.js';

// Stav aplikácie: zdroj pravdy je backend; ak nie je dostupný, pokračuje sa lokálne (offline režim).
// Lokálne zmeny používajú tie isté čisté funkcie (shared/logic.js) ako server.
export function useAppState() {
  const [state, setState] = useState(initialState);
  const [online, setOnline] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let alive = true;
    api.getState()
      .then((s) => alive && (setState({ ...initialState(), ...s }), setOnline(true)))
      .catch(() => alive && setOnline(false))
      .finally(() => alive && setReady(true));
    return () => { alive = false; };
  }, []);

  // Zavolá backend; úspech = online, chyba = offline (zmena zostane len lokálne).
  const sync = (call) => call().then(() => setOnline(true)).catch(() => setOnline(false));

  const saveTrip = (trip) => { setState((s) => logic.saveTrip(s, trip)); sync(() => api.saveTrip(trip)); };
  const revertTrip = (replaces) => { setState((s) => logic.revertTrip(s, replaces)); sync(() => api.revertTrip(replaces)); };
  const setAlert = (key, on) => { setState((s) => logic.setAlert(s, key, on)); sync(() => api.setAlert(key, on)); };

  const refreshDelay = async () => {
    try {
      const r = await api.refreshDelay();
      setState((s) => ({ ...s, delayStage: r.delayStage, delayUpdatedAt: r.delayUpdatedAt }));
      setOnline(true);
    } catch {
      setOnline(false);
      setState((s) => logic.refreshDelay(s));
    }
  };

  // Vráti nový nárok, existujúci nárok pre tú istú cestu, alebo null (na nárok nie je právo).
  const createClaim = async (kind, documents) => {
    const check = logic.canClaim(state, kind);
    if (!check.ok) return check.claim ?? null;
    try {
      const claim = await api.createClaim(kind, documents);
      setState((s) => logic.addClaim(s, claim));
      setOnline(true);
      return claim;
    } catch (e) {
      if (e?.status === 409 || e?.status === 422) return logic.claimFor(state, kind);
      setOnline(false);
      const claim = logic.makeClaim(state, kind, documents);
      setState((s) => logic.addClaim(s, claim));
      return claim;
    }
  };

  const reset = async () => {
    setState(initialState());
    await sync(() => api.reset());
  };

  return { state, online, ready, saveTrip, revertTrip, setAlert, refreshDelay, createClaim, reset };
}
