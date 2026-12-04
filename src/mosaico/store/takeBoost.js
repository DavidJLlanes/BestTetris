import { getMosaico, saveMosaico } from './mosaicoStore.js';
import { boostCount } from './boostCount.js';

/** Gasta una unidad de un potenciador. Devuelve si había. */
export function takeBoost(id) {
  if (boostCount(id) < 1) return false;
  const d = getMosaico();
  d.used = d.used || {};
  d.used[id] = (d.used[id] || 0) + 1;
  saveMosaico();
  return true;
}
