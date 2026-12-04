import { SHAPES } from '../../config/shapes.js';

/** Elige una forma del conjunto según su peso. */
export function pickShape(set, rng) {
  const total = set.reduce((s, id) => s + SHAPES[id].weight, 0);
  let r = rng() * total;
  for (const id of set) { r -= SHAPES[id].weight; if (r < 0) return id; }
  return set[set.length - 1];
}
