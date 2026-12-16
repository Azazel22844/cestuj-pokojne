// Čisté funkcie nad stavom aplikácie. Používa ich backend, statický režim (localStorage)
// aj frontend pri offline fallbacku – preto je logika všade rovnaká.
import { DELAY_STAGES, delayMinutes, entitlement, claimId, documentIds, CLAIMABLE, CLAIM_KINDS } from './data.js';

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

/**
 * Aktuálny nárok pre situáciu podľa stavu: ak si cestujúci vybral náhradné spojenie,
 * rozhoduje jeho neskorší príchod; inak pri meškaní odhad meškania.
 */
export function entitlementFor(s, kind) {
  const saved = s.savedTrips.find((t) => t.replaces === kind);
  if (saved && kind !== 'last') return entitlement(kind, saved.deltaMin);
  return entitlement(kind, kind === 'delayed' ? delayMinutes(s.delayStage) : null);
}

export const claimFor = (s, kind) => s.claims.find((c) => c.kind === kind) ?? null;

/** Dá sa nárok pripraviť? Jeden nárok na jednu cestu a len pri úrovni, na ktorú je nárok. */
export function canClaim(s, kind) {
  if (!CLAIM_KINDS.includes(kind)) return { ok: false, reason: 'unknownKind' };
  const existing = claimFor(s, kind);
  if (existing) return { ok: false, reason: 'exists', claim: existing };
  if (!CLAIMABLE.includes(entitlementFor(s, kind).tier)) return { ok: false, reason: 'notEligible' };
  return { ok: true };
}

/** Vytvorí nárok alebo vráti null, ak ho podať nemožno (pozri canClaim). */
export function makeClaim(s, kind, documents = [], now = new Date()) {
  if (!canClaim(s, kind).ok) return null;
  return {
    id: claimId(now.getFullYear(), s.claims.length + 1),
    kind,
    createdAt: now.toISOString(),
    documents: documents.filter((d) => documentIds.includes(d)),
    ...entitlementFor(s, kind),
  };
}

export const addClaim = (s, claim) => (claim && !claimFor(s, claim.kind) ? { ...s, claims: [...s.claims, claim] } : s);

export const validTrip = (t) =>
  t && ['cancelled', 'delayed'].includes(t.replaces) && ['train', 'bus'].includes(t.mode) &&
  ['from', 'to', 'dep', 'arr'].every((k) => typeof t[k] === 'string' && t[k]) && Number.isFinite(t.deltaMin);
