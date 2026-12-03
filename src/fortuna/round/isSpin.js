import { collides } from '../../core/pieces/collides.js';

/**
 * Giro final: la última acción fue girar y la pieza queda encajada (no puede moverse a los lados
 * ni hacia arriba). La T vale con la regla clásica de las tres esquinas. Se mira con la pieza
 * ya fijada, así que sus bloques se apartan un momento.
 */
export function isSpin(g, p, cells, tspin) {
  if (tspin === 'full') return true;
  if (!g.lastRotate || p.type === 'O') return false;
  const b = g.board;
  cells.forEach(([x, y]) => { if (y >= 0) b[y][x] = null; });
  const stuck = collides(b, p, p.rot, p.x - 1, p.y) && collides(b, p, p.rot, p.x + 1, p.y) && collides(b, p, p.rot, p.x, p.y - 1);
  cells.forEach(([x, y]) => { if (y >= 0) b[y][x] = p.type; });
  return stuck;
}
