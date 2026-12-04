import { BARRIOS, LEVELS_PER_BARRIO } from '../config/barrios.js';
import { shapesFor } from '../config/shapes.js';
import { seededRandom } from '../../util/seededRandom.js';
import { levelDifficulty } from './levelDifficulty.js';
import { makePreset } from './makePreset.js';
import { makeTiles } from './makeTiles.js';
import { levelPlan } from './levelPlan.js';
import { levelTask } from './levelTask.js';

const cache = new Map();

/**
 * Nivel n (1 a 300) de la Ciudad Neón, siempre igual para el mismo n: tablero, piezas que da,
 * objetivos, bloques y obstáculos de salida, formas que salen y cuánta ayuda da la bandeja.
 */
export function buildLevel(n) {
  if (cache.has(n)) return cache.get(n);
  const b = Math.floor((n - 1) / LEVELS_PER_BARRIO), i = (n - 1) % LEVELS_PER_BARRIO;
  const boss = i === LEVELS_PER_BARRIO - 1;
  const plan = levelPlan(b, i, boss);
  const d = Math.max(0, levelDifficulty(n) - (plan.intro ? 0.06 : 0) - (plan.easy ? 0.04 : 0));
  const rng = seededRandom(n * 7919 + 13);
  const size = (b >= 8 && i % 6 === 5) ? 10 : (b >= 4 && i % 5 === 2) ? 9 : 8;
  const task = levelTask(plan, d, size, b, rng);
  const presetCells = i % 5 === 3 || boss ? Math.round(size * size * (0.1 + d * 0.14)) : Math.round(d * 10);
  const preset = makePreset(size, presetCells, rng);
  const stones = plan.have.includes('stone') && plan.intro !== 'stone' && (i % 5 === 0 || boss || rng() < 0.25) ? 2 + Math.round(d * 6) : plan.intro === 'stone' ? 4 : 0;
  const tiles = makeTiles(size, preset, [...task.tiles, ...(stones ? [{ k: 'stone', count: stones }] : [])], rng);
  const level = {
    n, barrio: b, index: i, boss, d, size, goals: task.goals, pieces: task.pieces, gemRate: task.gemRate || 0,
    preset, tiles, intro: plan.intro,
    spins: plan.intro || d < 0.3 ? 3 : d < 0.6 ? 2 : 1, // giros del nivel
    set: shapesFor(b), mercy: d < 0.25 ? 3 : d < 0.7 ? 2 : 1,
    seed: n * 104729 + 7, color: BARRIOS[b].a,
  };
  cache.set(n, level);
  return level;
}
