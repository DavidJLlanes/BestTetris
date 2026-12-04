import { PEGATINAS } from '../config/pegatinas.js';
import { runRandom } from '../run/runRandom.js';

/** Pegatina de un talismán de la tienda según el riesgo (las más duras se prueban primero), o null. */
export function rollSticker(run) {
  for (const id of ['alquiler', 'efimero', 'eterno']) {
    const p = PEGATINAS[id];
    if (run.risk >= p.minRisk && runRandom(run) < p.odds) return id;
  }
  return null;
}
