import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';
import { initialState, DELAY_STAGES, delayMinutes, entitlement, claimId } from '../../shared/data.js';

// Stav aplikácie: zdroj pravdy je backend; ak nie je dostupný, pokračuje sa lokálne (offline režim).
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
  const sync = useCallback((call) => call().then(() => setOnline(true)).catch(() => setOnline(false)), []);

  const saveTrip = (trip) => {
    setState((s) => ({ ...s, savedTrips: [...s.savedTrips.filter((t) => t.replaces !== trip.replaces), trip] }));
    sync(() => api.saveTrip(trip));
  };

  const setAlert = (key, on) => {
    setState((s) => ({ ...s, alerts: { ...s.alerts, [key]: on } }));
    sync(() => api.setAlert(key, on));
  };

  const refreshDelay = async () => {
    try {
      const r = await api.refreshDelay();
      setState((s) => ({ ...s, delayStage: r.delayStage, delayUpdatedAt: r.delayUpdatedAt }));
      setOnline(true);
    } catch {
      setOnline(false);
      setState((s) => ({
        ...s,
        delayStage: Math.min(s.delayStage + 1, DELAY_STAGES.length - 1),
        delayUpdatedAt: new Date().toISOString(),
      }));
    }
  };

  const createClaim = async (kind, documents) => {
    try {
      const claim = await api.createClaim(kind, documents);
      setState((s) => ({ ...s, claims: [...s.claims, claim] }));
      setOnline(true);
      return claim;
    } catch {
      // Offline: nárok vytvoríme lokálne rovnakou čistou funkciou ako backend.
      setOnline(false);
      const now = new Date();
      const claim = {
        id: claimId(now.getFullYear(), state.claims.length + 1),
        kind,
        createdAt: now.toISOString(),
        documents,
        ...entitlement(kind, kind === 'delayed' ? delayMinutes(state.delayStage) : null),
      };
      setState((s) => ({ ...s, claims: [...s.claims, claim] }));
      return claim;
    }
  };

  const reset = async () => {
    setState(initialState());
    await sync(() => api.reset());
  };

  return { state, online, ready, saveTrip, setAlert, refreshDelay, createClaim, reset };
}
