import { EDICIONES } from '../config/ediciones.js';
import { runRandom } from '../run/runRandom.js';

/** Edición de un talismán que sale en la tienda o en un sobre (casi siempre ninguna). */
export function rollEdition(run) {
  const r = runRandom(run);
  let acc = 0;
  for (const [id, e] of Object.entries(EDICIONES)) { acc += e.odds; if (r < acc) return id; }
  return null;
}
