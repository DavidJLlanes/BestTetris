import { bolsaById } from '../config/bolsas.js';
import { START_COINS, SLOTS } from '../config/balance.js';
import { ALL_PLAYS } from '../config/plays.js';
import { buildDeck } from './buildDeck.js';
import { guardianFor } from './guardianFor.js';
import { runPick } from './runRandom.js';
import { TALISMANS } from '../talismans/index.js';
import { RUNAS, RUNA_SLOTS } from '../runas/index.js';
import { RELIQUIAS } from '../reliquias/index.js';
import { buyRelic } from '../reliquias/buyRelic.js';
import { desafioById } from '../config/desafios.js';

/**
 * Partida nueva de Fortuna con una bolsa inicial y un nivel de riesgo. unlocked: ids de talismanes
 * abiertos (la bolsa Caótica regala uno raro de entre ellos). challenge: id de un desafío (reglas fijas).
 */
export function newRun({ bolsaId = 'clasica', risk = 1, seed = (Math.random() * 2 ** 32) >>> 0, unlocked = null, challenge = null } = {}) {
  const ch = challenge && desafioById(challenge);
  if (ch) risk = 1;
  const bolsa = ch ? ch.bolsa || bolsaById('clasica') : bolsaById(bolsaId);
  const deck = buildDeck(bolsa);
  const run = {
    v: 1, seed, n: 0, bolsaId: bolsa.id, risk,
    sala: 1, ronda: 0, phase: 'intro',
    coins: bolsa.coins ?? START_COINS,
    slots: bolsa.slots || SLOTS,
    piecesDelta: bolsa.piecesDelta || 0,
    talismans: [],
    levels: Object.fromEntries(ALL_PLAYS.map((id) => [id, 1])),
    deck, nextUid: deck.length + 1,
    bosses: {},
    shop: null,
    stats: { rounds: 0, plays: 0, lines: 0, bestPlay: 0, bestName: '', coins: 0, bosses: 0 },
    started: Date.now(),
  };
  if (bolsa.rare) {
    const pool = TALISMANS.filter((t) => t.rarity === 2 && (!unlocked || unlocked.has(t.id)));
    if (pool.length) run.talismans.push({ id: runPick(run, pool).id, v: 0 });
  }
  if (bolsa.runas) {
    run.runaSlots = RUNA_SLOTS + 1;
    run.runas = Array.from({ length: bolsa.runas }, () => runPick(run, RUNAS.filter((r) => r.when === 'round')).id);
  }
  if (bolsa.relic) buyRelic(run, runPick(run, RELIQUIAS).id);
  if (ch) { run.challenge = ch.id; if (ch.setup) ch.setup(run); }
  guardianFor(run, 1);
  return run;
}
