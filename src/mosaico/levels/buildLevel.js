import { LEVEL_TUNING } from '../config/levelTuning.js';
import { makeLevel } from './makeLevel.js';

const cache = new Map();

/**
 * Nivel n (1 a 300) de la Ciudad Neón, con la ayuda, el tamaño del objetivo y las piezas calibrados por el simulador
 * (config/levelTuning.js). Siempre igual para el mismo n.
 */
export function buildLevel(n) {
  if (cache.has(n)) return cache.get(n);
  const [pieces, ease, scale] = LEVEL_TUNING[n - 1] || [];
  const level = makeLevel(n, ease || 0, scale || 1);
  if (pieces) level.pieces = pieces;
  cache.set(n, level);
  return level;
}
