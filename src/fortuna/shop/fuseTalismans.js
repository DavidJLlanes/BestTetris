import { RECIPES } from '../talismans/fusions.js';
import { FUSION_PRICE } from '../config/balance.js';
import { EDICION_IDS } from '../config/ediciones.js';
import { fusedSticker } from './fusedSticker.js';

/** La mejor edición de las dos (la que va más tarde en la lista es más rara). */
const bestEd = (x, y) => [x, y].filter(Boolean).sort((p, q) => EDICION_IDS.indexOf(q) - EDICION_IDS.indexOf(p))[0] || null;

/**
 * Funde los dos talismanes de una receta en uno, en el hueco del primero. Se queda la mejor
 * edición y la pegatina que manda (ver fusedSticker). Devuelve { ok, reason }.
 */
export function fuseTalismans(run, recipeId) {
  const r = RECIPES.find((x) => x.id === recipeId);
  if (!r) return { ok: false, reason: 'none' };
  const ia = run.talismans.findIndex((t) => t.id === r.a), ib = run.talismans.findIndex((t) => t.id === r.b);
  if (ia < 0 || ib < 0) return { ok: false, reason: 'none' };
  if (run.coins < FUSION_PRICE) return { ok: false, reason: 'coins' };
  const A = run.talismans[ia], B = run.talismans[ib];
  const fused = { id: r.id, v: 0 };
  const ed = bestEd(A.ed, B.ed);
  if (ed) fused.ed = ed;
  Object.assign(fused, fusedSticker(A, B));
  run.talismans[Math.min(ia, ib)] = fused;
  run.talismans.splice(Math.max(ia, ib), 1);
  run.coins -= FUSION_PRICE;
  run.fusions = (run.fusions || 0) + 1;
  return { ok: true, id: r.id };
}
