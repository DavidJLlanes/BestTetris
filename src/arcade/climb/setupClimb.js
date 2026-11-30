import { TOTAL } from '../../config/board.js';
import { placeStar } from './placeStar.js';

/** Estado inicial de Plataformas: el héroe en el suelo, a un lado, y la primera estrella. */
export function setupClimb(g) {
  const x = g.random() < 0.5 ? 1 : 8, y = TOTAL - 1;
  g.custom.hero = { x, y, fx: x, fy: y, face: x < 5 ? 1 : -1, kind: 'walk', t: 1, dur: 1, land: 0, wait: 0 };
  Object.assign(g.custom, { route: null, reachable: false, seenLines: 0, owedRows: 0 });
  Object.assign(g.stats, { stars: 0, jumps: 0 });
  placeStar(g);
}
