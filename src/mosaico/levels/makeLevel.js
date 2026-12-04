import { BARRIOS, LEVELS_PER_BARRIO } from '../config/barrios.js';
import { shapesFor } from '../config/shapes.js';
import { seededRandom } from '../../util/seededRandom.js';
import { levelDifficulty } from './levelDifficulty.js';
import { makePreset } from './makePreset.js';
import { makeTiles } from './makeTiles.js';
import { levelPlan } from './levelPlan.js';
import { levelTask } from './levelTask.js';
import { applyEase } from './applyEase.js';
import { scaleGoals } from './scaleGoals.js';

/**
 * Nivel n (1 a 300) tal como sale de las reglas, con un grado de ayuda `ease` (0 a 5: más piezas que
 * caben, menos bloques de salida, menos piedra y bombas más lentas) y un tamaño de objetivo `scale`
 * (para que el nivel dure lo que debe). Siempre igual para los mismos n, ease y scale.
 */
export function makeLevel(n, ease = 0, scale = 1, salt = 0) {
  const b = Math.floor((n - 1) / LEVELS_PER_BARRIO), i = (n - 1) % LEVELS_PER_BARRIO;
  const boss = i === LEVELS_PER_BARRIO - 1;
  const plan = levelPlan(b, i, boss);
  const d = Math.max(0, levelDifficulty(n) - (plan.intro ? 0.06 : 0) - (plan.easy ? 0.04 : 0));
  const rng = seededRandom((n * 7919 + 13 + salt) >>> 0); // salt: otro tablero con las mismas reglas (reto del día)
  const size = (b >= 8 && i % 6 === 5) ? 10 : (b >= 4 && i % 5 === 2) ? 9 : 8;
  const task = levelTask(plan, d, size, b, rng);
  const goals = scaleGoals(task.goals, scale);
  const presetCells = i % 5 === 3 || boss ? Math.round(size * size * (0.1 + d * 0.14)) : Math.round(d * 10);
  const stones = plan.have.includes('stone') && plan.intro !== 'stone' && (i % 5 === 0 || boss || rng() < 0.25) ? 2 + Math.round(d * 6) : plan.intro === 'stone' ? 4 : 0;
  const e = applyEase(ease, { mercy: d < 0.25 ? 3 : d < 0.7 ? 2 : 1, presetCells, stones });
  const preset = makePreset(size, e.presetCells, rng);
  const tiles = makeTiles(size, preset, [...task.tiles, ...(e.stones ? [{ k: 'stone', count: e.stones }] : [])], rng);
  Object.values(tiles).forEach((t) => { if (t.k === 'bomb') t.n += e.bombTime; });
  return {
    n, barrio: b, index: i, boss, d, ease, size, goals, pieces: task.pieces, gemRate: task.gemRate || 0,
    preset, tiles, intro: plan.intro,
    spins: plan.intro || d < 0.3 ? 3 : d < 0.6 ? 2 : 1, // giros del nivel
    set: shapesFor(b), mercy: e.mercy,
    seed: n * 104729 + 7, color: BARRIOS[b].a,
  };
}
