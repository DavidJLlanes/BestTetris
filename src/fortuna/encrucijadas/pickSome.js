import { runRandom } from '../run/runRandom.js';

/** Hasta n elementos distintos de una lista, con el azar de la partida. */
export function pickSome(run, list, n) {
  const pool = [...list], out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(runRandom(run) * pool.length), 1)[0]);
  return out;
}
