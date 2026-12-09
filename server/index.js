import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { load, save } from './store.js';
import { DELAY_STAGES, delayMinutes, entitlement, claimId, initialState, documents } from '../shared/data.js';

const app = express();
app.use(express.json());

let state = load();
const persist = () => save(state);
const bad = (res, msg) => res.status(400).json({ error: msg });

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Celý stav aplikácie
app.get('/api/state', (_req, res) => res.json(state));

// Uložená (nová) cesta – nahradí pôvodnú cestu v rovnakom „slote“
app.put('/api/saved-trips', (req, res) => {
  const { route, note, replaces } = req.body ?? {};
  if (!route || !replaces) return bad(res, 'Chýba route alebo replaces.');
  state.savedTrips = [...state.savedTrips.filter((t) => t.replaces !== replaces), { route, note: note ?? '', replaces }];
  persist();
  res.json(state);
});

// Upozornenie zapnuté/vypnuté
app.put('/api/alerts/:key', (req, res) => {
  const { key } = req.params;
  if (!(key in state.alerts)) return bad(res, 'Neznáme upozornenie.');
  state.alerts[key] = Boolean(req.body?.on);
  persist();
  res.json(state);
});

// Simulácia obnovenia odhadu meškania (štádiá: neznáme → 25 → 70 → 130 min)
app.post('/api/delay/refresh', (_req, res) => {
  state.delayStage = Math.min(state.delayStage + 1, DELAY_STAGES.length - 1);
  state.delayUpdatedAt = new Date().toISOString();
  persist();
  res.json({ delayStage: state.delayStage, delayUpdatedAt: state.delayUpdatedAt });
});

// Vytvorenie nároku
app.post('/api/claims', (req, res) => {
  const { kind, documents: docs } = req.body ?? {};
  if (!['cancelled', 'delayed'].includes(kind)) return bad(res, 'Neplatný druh nároku.');
  const list = Array.isArray(docs) ? docs.filter((d) => documents.includes(d)) : [];
  const now = new Date();
  const result = entitlement(kind, kind === 'delayed' ? delayMinutes(state.delayStage) : null);
  const claim = {
    id: claimId(now.getFullYear(), state.claims.length + 1),
    kind,
    createdAt: now.toISOString(),
    documents: list,
    ...result,
  };
  state.claims = [...state.claims, claim];
  persist();
  res.status(201).json(claim);
});

// Obnovenie demo dát
app.post('/api/reset', (_req, res) => {
  state = initialState();
  persist();
  res.json(state);
});

// Produkcia: obsluhuje aj zostavený frontend (dist/)
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`Cestuj pokojne: server beží na http://localhost:${port}`));
