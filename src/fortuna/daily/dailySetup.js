import { seededRandom } from '../../util/seededRandom.js';
import { BOLSAS } from '../config/bolsas.js';

/** Semilla de un texto (FNV-1a de 32 bits). */
export function hashSeed(text) {
  let h = 0x811c9dc5;
  for (const ch of text) { h ^= ch.charCodeAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}

/** La Fortuna del día: la misma semilla, bolsa y riesgo (1 a 3) para todos ese día. */
export function dailySetup(key) {
  const seed = hashSeed(`fortuna-${key}`), r = seededRandom(seed);
  return { seed, bolsaId: BOLSAS[Math.floor(r() * BOLSAS.length)].id, risk: 1 + Math.floor(r() * 3) };
}
