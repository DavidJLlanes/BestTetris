import { canPlace } from '../../src/mosaico/core/board/canPlace.js';
import { wouldClear } from '../../src/mosaico/core/board/wouldClear.js';

/** Contacto de la pieza con bordes y bloques (cuanto más encajada, mejor). */
function snug(grid, size, piece, x, y) {
  const own = new Set(piece.cells.map(([cx, cy]) => `${x + cx},${y + cy}`));
  let n = 0;
  for (const [cx, cy] of piece.cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const px = x + cx + dx, py = y + cy + dy;
    if (own.has(`${px},${py}`)) continue;
    if (px < 0 || py < 0 || px >= size || py >= size || grid[py * size + px]) n++;
  }
  return n;
}

/** Jugador automático codicioso: la jugada que más limpia y, si empata, la más encajada. */
export function botMove(game) {
  let best = null;
  game.tray.forEach((p, slot) => {
    if (!p) return;
    for (let y = 0; y <= game.size - p.h; y++) for (let x = 0; x <= game.size - p.w; x++) {
      if (!canPlace(game.grid, game.size, p, x, y)) continue;
      const l = wouldClear(game.grid, game.size, p, x, y);
      const v = (l.rows.length + l.cols.length) * 100 + snug(game.grid, game.size, p, x, y) * 3 + p.cells.length;
      if (!best || v > best.v) best = { slot, x, y, v };
    }
  });
  return best;
}
