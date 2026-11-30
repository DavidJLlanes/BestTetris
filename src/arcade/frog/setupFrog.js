import { spawnLeaf } from './spawnLeaf.js';
import { placeFrog } from './placeFrog.js';

/** Estado inicial de Ranita: la rana en el suelo y unas piezas flotantes ya bajando. */
export function setupFrog(g) {
  Object.assign(g.custom, { leaves: [], nextId: 1, spawn: 2.6, seenLines: 0, frog: null });
  Object.assign(g.stats, { crossings: 0, hops: 0 });
  placeFrog(g, 4);
  for (const y of [8, 13]) spawnLeaf(g, y);
}
