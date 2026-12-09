// Čisté funkcie nad stavom aplikácie. Používa ich backend, statický režim (localStorage)
// aj frontend pri offline fallbacku – preto je logika všade rovnaká.
import { DELAY_STAGES, delayMinutes, entitlement, claimId, documentIds } from './data.js';

export const saveTrip = (s, trip) => ({
  ...s,
  savedTrips: [...s.savedTrips.filter((t) => t.replaces !== trip.replaces), trip],
});

export const revertTrip = (s, replaces) => ({
  ...s,
  savedTrips: s.savedTrips.filter((t) => t.replaces !== replaces),
});

export const setAlert = (s, key, on) => ({ ...s, alerts: { ...s.alerts, [key]: Boolean(on) } });

export const refreshDelay = (s, now = new Date()) => ({
  ...s,
  delayStage: Math.min(s.delayStage + 1, DELAY_STAGES.length - 1),
  delayUpdatedAt: now.toISOString(),
});

export function makeClaim(s, kind, documents = [], now = new Date()) {
  return {
    id: claimId(now.getFullYear(), s.claims.length + 1),
    kind,
    createdAt: now.toISOString(),
    documents: documents.filter((d) => documentIds.includes(d)),
    ...entitlement(kind, kind === 'delayed' ? delayMinutes(s.delayStage) : null),
  };
}

export const addClaim = (s, claim) => ({ ...s, claims: [...s.claims, claim] });

export const validTrip = (t) =>
  t && ['cancelled', 'delayed'].includes(t.replaces) && ['train', 'bus'].includes(t.mode) &&
  ['from', 'to', 'dep', 'arr'].every((k) => typeof t[k] === 'string' && t[k]) && Number.isFinite(t.deltaMin);
