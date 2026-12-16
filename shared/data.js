// Dáta a čistá logika zdieľané frontendom (offline / statický režim) aj backendom.
// Dáta sú nezávislé od jazyka – texty sú v src/i18n. Simulované dáta, nie reálny cestovný poriadok.

export const trips = {
  cancelled: { id: 'cancelled', from: 'Košice', dep: '15:10', to: 'Žilina', arr: '18:40', status: 'cancelled' },
  delayed: { id: 'delayed', from: 'Poprad', dep: '17:40', to: 'Košice', arr: '19:05', status: 'delayed' },
  tomorrow: { id: 'tomorrow', from: 'Žilina', dep: '07:20', to: 'Košice', arr: '10:50', status: 'ontime' },
};

export const lastConnection = { train: 'R 521', from: 'Žilina', dep: '21:15', to: 'Košice', arr: '00:45', status: 'cancelled' };

// Demo „aktuálny čas“: dátum je skutočný, ale časy spojov sú vymyslené. Aby ponúkané spoje
// (napr. 16:05) neboli „už odídené“, aplikácia počíta a zobrazuje s pevným demo časom.
export const DEMO_TIME = '14:50';

// Alternatívy: deltaMin = o koľko minút je príchod neskôr oproti pôvodnej ceste.
export const alternatives = {
  cancelled: {
    replaces: 'cancelled',
    original: trips.cancelled,
    options: [
      { id: 'a1', mode: 'train', from: 'Košice', dep: '16:05', to: 'Žilina', arr: '19:25', deltaMin: 45, transfers: 0, badge: 'fastest' },
      { id: 'a2', mode: 'train', from: 'Košice', dep: '17:10', to: 'Žilina', arr: '20:40', deltaMin: 120, transfers: 1 },
      { id: 'a3', mode: 'bus', from: 'Košice', dep: '16:30', to: 'Žilina', arr: '21:00', deltaMin: 140, transfers: 0, badge: 'replacement' },
    ],
  },
  delayed: {
    replaces: 'delayed',
    original: trips.delayed,
    options: [
      { id: 'b1', mode: 'train', from: 'Poprad', dep: '17:55', to: 'Košice', arr: '19:20', deltaMin: 15, transfers: 0, badge: 'fastest' },
      { id: 'b2', mode: 'train', from: 'Poprad', dep: '18:20', to: 'Košice', arr: '19:50', deltaMin: 45, transfers: 0 },
      { id: 'b3', mode: 'bus', from: 'Poprad', dep: '18:00', to: 'Košice', arr: '19:55', deltaMin: 50, transfers: 0, badge: 'replacement' },
    ],
  },
};

// Práva (identifikátory; názvy a podmienky sú v slovníku).
// cancelled – zrušený spoj, dnes ešte idú iné spojenia (alternatívy existujú)
// last – zrušený posledný spoj dňa, dnes už nejde nič (jediná situácia s nocľahom)
export const rightIds = {
  cancelled: ['reroute', 'refund', 'refreshment', 'compensationLate'],
  delayed: ['refreshment', 'compensation', 'transport'],
  last: ['accommodation', 'nextMorning', 'refund', 'refreshment'],
};

export const CLAIM_KINDS = ['cancelled', 'delayed', 'last'];

// Úrovne nároku, pre ktoré má zmysel podať žiadosť (pri ostatných tlačidlo nie je dostupné).
export const CLAIMABLE = ['rerouteOrRefund', 'compensation25', 'compensation50', 'overnight'];

export const documentIds = ['confirmation', 'receipts', 'ticket'];

// Simulované štádiá odhadu meškania (null = odhad zatiaľ nie je známy).
export const DELAY_STAGES = [null, 25, 70, 130];

/** Aktuálne meškanie v minútach (alebo null) podľa štádia. */
export const delayMinutes = (stage) => DELAY_STAGES[Math.min(Math.max(stage ?? 0, 0), DELAY_STAGES.length - 1)];

/**
 * Nárok cestujúceho (čistá funkcia – rovnaká logika vo frontende aj backende).
 * kind: 'cancelled' | 'delayed' | 'last'
 * minutes: o koľko minút neskôr cestujúci dorazí do cieľa (pri meškaní odhad, pri náhradnom
 *          spojení rozdiel oproti pôvodnej ceste); null = zatiaľ nevieme.
 * Vracia kód úrovne (`tier`) a minúty; texty sú v slovníku.
 */
export function entitlement(kind, minutes) {
  if (kind === 'last') return { tier: 'overnight', minutes: null };
  if (kind === 'cancelled' && minutes == null) return { tier: 'rerouteOrRefund', minutes: null };
  if (minutes == null) return { tier: 'unknown', minutes: null };
  if (minutes >= 120) return { tier: 'compensation50', minutes };
  if (minutes >= 60) return { tier: 'compensation25', minutes };
  return { tier: kind === 'cancelled' ? 'rerouted' : 'none', minutes };
}

export const claimId = (year, seq) => `NK-${year}-${String(seq).padStart(4, '0')}`;

export const initialState = () => ({
  savedTrips: [],
  alerts: { delayed: false, last: false },
  claims: [],
  delayStage: 0,
  delayUpdatedAt: null,
});
