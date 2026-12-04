import { RECIPES } from '../talismans/fusions.js';

/** Fusiones que puedes hacer ya: tienes los dos talismanes de la receta. */
export function fusionsReady(run) {
  const own = new Set(run.talismans.map((t) => t.id));
  return RECIPES.filter((r) => own.has(r.a) && own.has(r.b));
}

/** La receta en la que entra un talismán junto a otro que ya llevas (para avisar en la tienda). */
export function fusionPartner(run, id) {
  const own = new Set(run.talismans.map((t) => t.id));
  return RECIPES.find((r) => (r.a === id && own.has(r.b)) || (r.b === id && own.has(r.a))) || null;
}
