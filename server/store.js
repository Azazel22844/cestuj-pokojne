import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initialState } from '../shared/data.js';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'data');
const file = process.env.STATE_FILE || path.join(dir, 'state.json');

// Jednoduché súborové úložisko (JSON). Databáza nie je potrebná.
export function load() {
  try {
    return { ...initialState(), ...JSON.parse(fs.readFileSync(file, 'utf8')) };
  } catch {
    return initialState();
  }
}

export function save(state) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(state, null, 2));
}
