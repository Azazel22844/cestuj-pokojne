import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { load, save } from './store.js';
import { initialState } from '../shared/data.js';
import * as logic from '../shared/logic.js';

const app = express();
app.use(express.json());

let state = load();
const commit = (next) => { state = next; save(state); return state; };
const bad = (res, msg) => res.status(400).json({ error: msg });

app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Celý stav aplikácie
app.get('/api/state', (_req, res) => res.json(state));

// Uložená (nová) cesta – nahradí pôvodnú cestu v rovnakom „slote“
app.put('/api/saved-trips', (req, res) => {
  if (!logic.validTrip(req.body)) return bad(res, 'Neplatná cesta.');
  const { mode, from, dep, to, arr, deltaMin, replaces } = req.body;
  res.json(commit(logic.saveTrip(state, { mode, from, dep, to, arr, deltaMin, replaces })));
});

// Vrátenie pôvodnej cesty (zrušenie uloženej)
app.delete('/api/saved-trips/:replaces', (req, res) => {
  if (!['cancelled', 'delayed'].includes(req.params.replaces)) return bad(res, 'Neznáma cesta.');
  res.json(commit(logic.revertTrip(state, req.params.replaces)));
});

// Upozornenie zapnuté/vypnuté
app.put('/api/alerts/:key', (req, res) => {
  if (!(req.params.key in state.alerts)) return bad(res, 'Neznáme upozornenie.');
  res.json(commit(logic.setAlert(state, req.params.key, req.body?.on)));
});

// Simulácia obnovenia odhadu meškania (neznáme → 25 → 70 → 130 min)
app.post('/api/delay/refresh', (_req, res) => {
  const next = commit(logic.refreshDelay(state));
  res.json({ delayStage: next.delayStage, delayUpdatedAt: next.delayUpdatedAt });
});

// Vytvorenie nároku
app.post('/api/claims', (req, res) => {
  const { kind, documents } = req.body ?? {};
  const check = logic.canClaim(state, kind);
  if (check.reason === 'unknownKind') return bad(res, 'Neplatný druh nároku.');
  // Na jednu cestu len jeden nárok; bez nároku (meškanie neznáme / pod 60 min) sa nevytvorí.
  if (check.reason === 'exists') return res.status(409).json({ error: 'Nárok už existuje.', claim: check.claim });
  if (!check.ok) return res.status(422).json({ error: 'Na nárok zatiaľ nemáte právo.' });
  const claim = logic.makeClaim(state, kind, Array.isArray(documents) ? documents : []);
  commit(logic.addClaim(state, claim));
  res.status(201).json(claim);
});

// Obnovenie demo dát
app.post('/api/reset', (_req, res) => res.json(commit(initialState())));

// Produkcia: obsluhuje aj zostavený frontend (dist/)
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`Cestuj pokojne: server beží na http://localhost:${port}`));
