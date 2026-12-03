import { seededRandom } from '../../util/seededRandom.js';

/** Número aleatorio reproducible de la partida: cada llamada avanza su contador (se guarda con ella). */
export function runRandom(run) {
  run.n = (run.n || 0) + 1;
  return seededRandom((run.seed + run.n * 7919) >>> 0)();
}

/** Elige uno de una lista con el azar de la partida. */
export const runPick = (run, list) => list[Math.floor(runRandom(run) * list.length)];
