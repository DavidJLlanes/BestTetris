import { getMosaico } from './mosaicoStore.js';

/** Unidades que quedan de un potenciador (conseguidas menos usadas, dos contadores que solo crecen). */
export function boostCount(id) {
  const d = getMosaico();
  return Math.max(0, ((d.got || {})[id] || 0) - ((d.used || {})[id] || 0));
}
