import { valeById } from '../config/vales.js';
import { valeFor } from './valeFor.js';
import { nextRound } from './nextRound.js';

/**
 * Te saltas la ronda actual (no la del guardián): no la juegas ni cobras su recompensa, te llevas
 * su vale y pasas a la siguiente. Devuelve el vale, o null si no se puede saltar.
 */
export function skipRound(run) {
  const id = valeFor(run);
  if (!id) return null;
  const v = valeById(id);
  if (v.give) v.give(run);
  run.stats.skips = (run.stats.skips || 0) + 1;
  nextRound(run);
  return v;
}
