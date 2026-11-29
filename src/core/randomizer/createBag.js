import { TYPES } from '../../config/shapes.js';

/**
 * Generador de bolsa: cada tanda contiene todas las piezas una vez, en orden aleatorio.
 * types: las piezas de la bolsa (por defecto las 7; las constelaciones sin girar quitan S y Z).
 */
export function createBag(rng = Math.random, types = TYPES) {
  let bag = [];
  return function next() {
    if (!bag.length) {
      bag = types.slice();
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    return bag.pop();
  };
}
