import { SHAPES_BY_BARRIO } from '../config/shapes.js';
import { LEVELS_PER_BARRIO } from '../config/barrios.js';
import { levelStars } from './levelStars.js';

/** Barrios cuyas formas salen siempre en la partida libre (las clásicas). */
export const FREE_BASE = 6;

/**
 * Formas de la partida libre: las clásicas siempre y, por cada jefe vencido desde el barrio 6,
 * las formas nuevas que trae el barrio siguiente. Así terminar barrios también cambia la partida libre.
 */
export function freeSet() {
  const set = SHAPES_BY_BARRIO.slice(0, FREE_BASE).flat();
  for (let b = FREE_BASE - 1; b + 1 < SHAPES_BY_BARRIO.length; b++) {
    if (!levelStars((b + 1) * LEVELS_PER_BARRIO)) break;
    set.push(...SHAPES_BY_BARRIO[b + 1]);
  }
  return set;
}
