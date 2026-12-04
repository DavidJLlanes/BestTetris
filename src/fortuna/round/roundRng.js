import { seededRandom } from '../../util/seededRandom.js';

/**
 * Azar de la ronda para todo lo que no son piezas (cristales que se rompen, runas de los sellos
 * azules). Va aparte del de las piezas para que, en la del día y en las retadas, la secuencia de
 * piezas sea la misma para todos aunque cada uno tenga mejoras distintas.
 */
export function roundRng(g) {
  const c = g.custom;
  if (!c.rng) c.rng = seededRandom(((Number.isFinite(g.seed) ? g.seed : Math.random() * 2 ** 32) ^ 0x5bd1e995) >>> 0);
  return c.rng;
}
