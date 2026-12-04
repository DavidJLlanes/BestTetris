import { BARRIOS, LEVELS_PER_BARRIO } from '../config/barrios.js';
import { shapesFor } from '../config/shapes.js';
import { seededRandom } from '../../util/seededRandom.js';
import { levelDifficulty } from './levelDifficulty.js';
import { makePreset } from './makePreset.js';
import { levelGoals } from './levelGoals.js';

const cache = new Map();

/**
 * Nivel n (1 a 300) de la Ciudad Neón, siempre igual para el mismo n: tablero, piezas que da,
 * objetivos, bloques de salida, formas que salen y cuánta ayuda da la bandeja.
 */
export function buildLevel(n) {
  if (cache.has(n)) return cache.get(n);
  const b = Math.floor((n - 1) / LEVELS_PER_BARRIO), i = (n - 1) % LEVELS_PER_BARRIO;
  const d = levelDifficulty(n);
  const rng = seededRandom(n * 7919 + 13);
  const size = (b >= 8 && i % 6 === 5) ? 10 : (b >= 4 && i % 5 === 2) ? 9 : 8;
  const boss = i === LEVELS_PER_BARRIO - 1;
  const { goals, pieces } = levelGoals(n, d, size, boss, rng);
  const presetCells = i % 5 === 3 || boss ? Math.round(size * size * (0.12 + d * 0.16)) : Math.round(d * 10);
  const level = {
    n, barrio: b, index: i, boss, d, size, goals, pieces,
    preset: makePreset(size, presetCells, rng),
    set: shapesFor(b), mercy: d < 0.25 ? 3 : d < 0.7 ? 2 : 1,
    seed: n * 104729 + 7, color: BARRIOS[b].a,
  };
  cache.set(n, level);
  return level;
}
