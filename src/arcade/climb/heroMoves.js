import { TOTAL } from '../../config/board.js';
import { isOpen } from '../shared/isOpen.js';
import { canStand } from './canStand.js';
import { CLIMB } from './config.js';

/**
 * Movimientos posibles desde (n.x, n.y): andar, subir de un salto (hasta 2 filas), saltar un hueco
 * de una casilla o dejarse caer por un borde. Cada uno lleva su clase para animarlo.
 */
export function heroMoves(g, n, set) {
  const out = [], open = (x, y) => isOpen(g, x, y, set), stand = (x, y) => canStand(g, x, y, set);
  for (const d of [-1, 1]) {
    const x = n.x + d;
    if (stand(x, n.y)) { out.push({ x, y: n.y, kind: 'walk' }); continue; }
    if (open(x, n.y)) {
      let y = n.y;
      while (y < TOTAL - 1 && !stand(x, y) && open(x, y + 1)) y++;
      if (stand(x, y)) out.push({ x, y, kind: 'fall' });
      if (open(n.x, n.y - 1) && open(x, n.y - 1) && stand(x + d, n.y)) out.push({ x: x + d, y: n.y, kind: 'jump' });
      continue;
    }
    for (let h = 1; h <= CLIMB.jumpHeight; h++) { // pared: trepa de un salto si cabe la cabeza
      if (!open(n.x, n.y - h)) break;
      if (stand(x, n.y - h)) { out.push({ x, y: n.y - h, kind: 'jump' }); break; }
    }
  }
  return out;
}
