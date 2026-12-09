// Dáta a čistá logika zdieľané frontendom (offline režim) aj backendom.
// Simulované dáta – nejde o reálny cestovný poriadok.

export const trips = {
  cancelled: { id: 'cancelled', route: 'Košice 15:10 → Žilina 18:40', status: 'Zrušený', tone: 'danger' },
  delayed: { id: 'delayed', route: 'Poprad 17:40 → Košice 19:05', status: 'Mešká', tone: 'warning' },
  tomorrow: { id: 'tomorrow', route: 'Žilina 07:20 → Košice 10:50', status: 'Včas', tone: 'success' },
  last: { id: 'last', route: 'Posledný spoj dnes' },
};

export const alternatives = {
  cancelled: {
    origin: 'Pôvodne 15:10 → 18:40 (zrušený)',
    replaces: 'cancelled',
    options: [
      { id: 'a1', badge: 'Najrýchlejšia', route: 'Košice 16:05 → Žilina 19:25', info: 'Priamy spoj · +45 min oproti pôvodnej ceste', saved: { route: 'Košice 16:05 → Žilina 19:25', note: '+45 min oproti pôvodnej ceste' } },
      { id: 'a2', route: 'Košice 17:10 → Žilina 20:40', info: '1 prestup · +2 h oproti pôvodnej ceste', saved: { route: 'Košice 17:10 → Žilina 20:40', note: '+2 h oproti pôvodnej ceste' } },
      { id: 'a3', badge: 'Náhradná doprava', route: 'Autobus Košice 16:30 → Žilina 21:00', info: 'Náhradná doprava · +2 h 20 min', saved: { route: 'Autobus Košice 16:30 → Žilina 21:00', note: '+2 h 20 min oproti pôvodnej ceste' } },
    ],
  },
  delayed: {
    origin: 'Pôvodne 17:40 → 19:05 (mešká)',
    replaces: 'delayed',
    options: [
      { id: 'b1', badge: 'Najrýchlejšia', route: 'Poprad 17:55 → Košice 19:20', info: 'Priamy spoj · +15 min oproti pôvodnej ceste', saved: { route: 'Poprad 17:55 → Košice 19:20', note: '+15 min oproti pôvodnej ceste' } },
      { id: 'b2', route: 'Poprad 18:20 → Košice 19:50', info: 'Priamy spoj · +45 min oproti pôvodnej ceste', saved: { route: 'Poprad 18:20 → Košice 19:50', note: '+45 min oproti pôvodnej ceste' } },
      { id: 'b3', badge: 'Náhradná doprava', route: 'Autobus Poprad 18:00 → Košice 19:55', info: 'Náhradná doprava · +50 min', saved: { route: 'Autobus Poprad 18:00 → Košice 19:55', note: '+50 min oproti pôvodnej ceste' } },
    ],
  },
};

export const rights = {
  cancelled: [
    { title: 'Náhradná preprava alebo nocľah', condition: 'Podmienka: spoj je zrušený a dnes už nejde iný' },
    { title: 'Občerstvenie', condition: 'Podmienka: čakanie nad 60 min' },
    { title: 'Odškodné 25 % / 50 % z ceny lístka', condition: 'Podmienka: meškanie 60–119 min → 25 %, 120 a viac min → 50 %' },
  ],
  delayed: [
    { title: 'Občerstvenie', condition: 'Podmienka: čakanie nad 60 min' },
    { title: 'Odškodné 25 % / 50 % z ceny lístka', condition: 'Podmienka: meškanie 60–119 min → 25 %, 120 a viac min → 50 %' },
    { title: 'Náhradná preprava', condition: 'Podmienka: meškanie presiahne 120 min' },
  ],
};

export const documents = [
  'Potvrdenie o zrušení / meškaní (foto)',
  'Bločky za výdavky',
  'Cestovný lístok',
];

// Simulované štádiá odhadu meškania (null = odhad zatiaľ nie je známy).
export const DELAY_STAGES = [null, 25, 70, 130];

/** Aktuálne meškanie v minútach (alebo null) podľa štádia. */
export const delayMinutes = (stage) => DELAY_STAGES[Math.min(Math.max(stage ?? 0, 0), DELAY_STAGES.length - 1)];

/**
 * Nárok cestujúceho. Čistá funkcia – rovnaká logika vo frontende aj backende.
 * kind: 'cancelled' | 'delayed'; minutes: odhadované meškanie alebo null.
 */
export function entitlement(kind, minutes) {
  if (kind === 'cancelled') {
    return { tier: 'replacement', label: 'Náhradná preprava alebo nocľah', detail: 'Spoj je zrušený a dnes už nejde iný.' };
  }
  if (minutes == null) {
    return { tier: 'unknown', label: 'Zatiaľ nie je jasné', detail: 'Odhad meškania nie je známy. Nárok sa určí podľa skutočného meškania.' };
  }
  if (minutes >= 120) return { tier: 'compensation50', label: 'Odškodné 50 % z ceny lístka', detail: `Meškanie ${minutes} min (120 a viac min).` };
  if (minutes >= 60) return { tier: 'compensation25', label: 'Odškodné 25 % z ceny lístka', detail: `Meškanie ${minutes} min (60–119 min).` };
  return { tier: 'none', label: 'Zatiaľ bez nároku na odškodné', detail: `Meškanie ${minutes} min je pod hranicou 60 min.` };
}

export const claimId = (year, seq) => `NK-${year}-${String(seq).padStart(4, '0')}`;

export const initialState = () => ({
  savedTrips: [],
  alerts: { delayed: false, last: false },
  claims: [],
  delayStage: 0,
  delayUpdatedAt: null,
});
