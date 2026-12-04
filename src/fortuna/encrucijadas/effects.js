import { pickSome } from './pickSome.js';
import { runRandom, runPick } from '../run/runRandom.js';
import { ALL_PLAYS } from '../config/plays.js';
import { RUNAS, ARCANAS, RUNA_SLOTS } from '../runas/index.js';
import { RELIQUIAS } from '../reliquias/index.js';
import { buyRelic } from '../reliquias/buyRelic.js';
import { talismanById } from '../talismans/index.js';
import { MIN_DECK } from '../config/balance.js';
import { noTalismans } from '../run/noTalismans.js';

/** Piezas fáciles de contar: los efectos de las encrucijadas, cada uno devuelve el texto de lo que pasó. */
export const runaRoom = (run) => (run.runaSlots || RUNA_SLOTS) - (run.runas || []).length;
export const loose = (run) => run.talismans.filter((t) => t.stk !== 'eterno');
export const plainEd = (run) => run.talismans.filter((t) => !t.ed);

export function levelUp(run, n) {
  const ids = pickSome(run, ALL_PLAYS, n);
  for (const id of ids) run.levels[id] = (run.levels[id] || 1) + 1;
  return ids.length;
}

export function modCards(run, mod, n) {
  const cards = pickSome(run, run.deck.filter((c) => !c.mod), n);
  for (const c of cards) c.mod = mod;
  return cards.length;
}

export function sealCards(run, seal, n) {
  const cards = pickSome(run, run.deck.filter((c) => !c.seal), n);
  for (const c of cards) c.seal = seal;
  return cards.length;
}

export function addRunas(run, n, arcane = false) {
  run.runas = run.runas || [];
  let k = 0;
  while (k < n && runaRoom(run) > 0) { run.runas.push(runPick(run, arcane ? ARCANAS : RUNAS).id); k++; }
  return k;
}

export function prune(run, n) {
  const cut = pickSome(run, run.deck.filter((c) => !c.mod && !c.seal), Math.min(n, run.deck.length - MIN_DECK));
  run.deck = run.deck.filter((c) => !cut.includes(c));
  return cut.length;
}

export function addCopies(run, n, mod) {
  const t = runPick(run, run.deck).t;
  for (let i = 0; i < n; i++) run.deck.push({ u: run.nextUid++, t, mod });
  return t;
}

/** Quita un talismán al azar que no sea eterno; devuelve su nombre o null. */
export function loseTalisman(run) {
  const list = loose(run);
  if (!list.length) return null;
  const t = runPick(run, list);
  run.talismans = run.talismans.filter((x) => x !== t);
  return (talismanById(t.id) || {}).name || 'un talismán';
}

export function newRelic(run) {
  const pool = RELIQUIAS.filter((r) => !(run.relics || []).includes(r.id) && !(r.id === 'bolsillo' && noTalismans(run)));
  if (!pool.length) return null;
  const r = runPick(run, pool);
  buyRelic(run, r.id);
  return r.name;
}

export const coinFlip = (run) => run.talismans.some((t) => t.id === 'herradura') || runRandom(run) < 0.5; // la Herradura siempre gana
