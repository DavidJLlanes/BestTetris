import { cleanTalismans } from './cleanTalismans.js';
import { cleanDeck } from './cleanDeck.js';
import { cleanIds } from './cleanIds.js';
import { validOffer } from './validOffer.js';
import { runaById } from '../../runas/index.js';
import { relicById } from '../../reliquias/index.js';
import { encrucijadaById } from '../../config/encrucijadas.js';
import { GUARDIANS } from '../../config/guardians.js';
import { MIN_DECK } from '../../config/balance.js';

const PHASES = ['intro', 'play', 'shop', 'over', 'won'];
const int = (v, lo, hi, def) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.floor(v))) : def);

/**
 * Partida guardada en un estado que el juego sabe pintar: lo que llega de una copia importada o
 * de la cuenta puede venir de otra versión o tocado a mano. Sin bolsa jugable, no hay partida.
 */
export function cleanRun(r) {
  if (!r || typeof r !== 'object') return null;
  const deck = cleanDeck(r.deck);
  if (deck.length < MIN_DECK) return null;
  const run = { ...r, deck, talismans: cleanTalismans(r.talismans) };
  run.runas = cleanIds(r.runas, runaById);
  run.relics = cleanIds(r.relics, relicById);
  run.risk = int(r.risk, 1, 8, 1); run.sala = int(r.sala, 1, 999, 1); run.ronda = int(r.ronda, 0, 2, 0);
  run.coins = int(r.coins, 0, 1e9, 0); run.slots = int(r.slots, 0, 20, 5);
  run.nextUid = Math.max(int(r.nextUid, 1, 1e9, 1), ...deck.map((c) => c.u + 1));
  if (!PHASES.includes(run.phase)) run.phase = 'over';
  run.levels = Object.fromEntries(Object.entries(r.levels && typeof r.levels === 'object' ? r.levels : {}).map(([k, v]) => [k, int(v, 1, 999, 1)]));
  run.bosses = Object.fromEntries(Object.entries(r.bosses && typeof r.bosses === 'object' ? r.bosses : {}).filter(([, g]) => typeof g === 'string' && Object.hasOwn(GUARDIANS, g)));
  run.stats = r.stats && typeof r.stats === 'object' ? r.stats : {};
  if (run.shop && !(Array.isArray(run.shop.items) && run.shop.items.every(validOffer))) run.shop = null;
  if (run.pack && !(Array.isArray(run.pack.cards) && run.pack.cards.every(validOffer))) run.pack = null;
  if (run.event && !encrucijadaById(run.event.id)) run.event = null;
  return run;
}
