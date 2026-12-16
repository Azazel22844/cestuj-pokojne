import { initialState } from '../shared/data.js';
import * as logic from '../shared/logic.js';

// --- REST API (Express backend) ---
async function request(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw Object.assign(new Error(`${method} ${url}: ${res.status}`), { status: res.status });
  return res.json();
}

const remoteApi = {
  getState: () => request('GET', '/api/state'),
  saveTrip: (trip) => request('PUT', '/api/saved-trips', trip),
  revertTrip: (replaces) => request('DELETE', `/api/saved-trips/${replaces}`),
  setAlert: (key, on) => request('PUT', `/api/alerts/${key}`, { on }),
  refreshDelay: () => request('POST', '/api/delay/refresh'),
  createClaim: (kind, documents) => request('POST', '/api/claims', { kind, documents }),
  reset: () => request('POST', '/api/reset'),
};

// --- Statický režim (`npm run build:static`): rovnaké API nad localStorage, bez servera ---
const KEY = 'cestuj-pokojne-state';
const read = () => {
  try { return { ...initialState(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return initialState(); }
};
const write = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* súkromný režim */ } return s; };

const localApi = {
  getState: async () => read(),
  saveTrip: async (trip) => write(logic.saveTrip(read(), trip)),
  revertTrip: async (replaces) => write(logic.revertTrip(read(), replaces)),
  setAlert: async (key, on) => write(logic.setAlert(read(), key, on)),
  refreshDelay: async () => {
    const s = write(logic.refreshDelay(read()));
    return { delayStage: s.delayStage, delayUpdatedAt: s.delayUpdatedAt };
  },
  createClaim: async (kind, documents) => {
    const s = read();
    const claim = logic.makeClaim(s, kind, documents);
    if (!claim) throw Object.assign(new Error('claim refused'), { status: 409 });
    write(logic.addClaim(s, claim));
    return claim;
  },
  reset: async () => write(initialState()),
};

export const STATIC_MODE = Boolean(import.meta.env.VITE_STATIC);
export const api = STATIC_MODE ? localApi : remoteApi;
