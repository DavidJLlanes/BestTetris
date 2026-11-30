import { TOTAL } from '../../config/board.js';

/** Estado inicial de Lluvia de meteoritos: cielo vacío, cañón en el centro y el primer meteorito en camino. */
export function setupMeteor(g) {
  Object.assign(g.custom, { meteors: [], beams: [], cannon: { x: 5, y: TOTAL, cool: 0, kick: 0 }, spawn: 1.6, nextId: 1, seenLines: 0, owedRows: 0 });
  Object.assign(g.stats, { meteors: 0, impacts: 0 });
}
