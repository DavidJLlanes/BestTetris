import { CONTRATOS } from '../config/contratos.js';
import { seededRandom } from '../../util/seededRandom.js';

/** El contrato de una ronda: fijo para cada partida, sala y ronda (null en el tutorial). */
export function contractFor(run, sala = run.sala, ronda = run.ronda) {
  if (run.tutorial) return null;
  const r = seededRandom((run.seed + sala * 131 + ronda * 17 + 7) >>> 0)();
  return CONTRATOS[Math.floor(r * CONTRATOS.length)];
}
