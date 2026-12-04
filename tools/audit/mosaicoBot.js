import { canPlace } from '../../src/mosaico/core/board/canPlace.js';
import { wouldClear } from '../../src/mosaico/core/board/wouldClear.js';
import { rotatePiece } from '../../src/mosaico/core/shapes/rotatePiece.js';
import { rotateSlot } from '../../src/mosaico/core/game/rotateSlot.js';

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

/** La mejor jugada con las piezas tal como están en la bandeja. */
function bestOf(game, tray) {
  let best = null;
  tray.forEach((p, slot) => {
    if (!p) return;
    for (let y = 0; y <= game.size - p.h; y++) for (let x = 0; x <= game.size - p.w; x++) {
      if (!canPlace(game.grid, game.size, p, x, y)) continue;
      const l = wouldClear(game, p, x, y);
      const v = (l.rows.length + l.cols.length) * 100 + snug(game.grid, game.size, p, x, y) * 3 + p.cells.length;
      if (!best || v > best.v) best = { slot, x, y, v };
    }
  });
  return best;
}

/**
 * Jugador automático codicioso: la jugada que más limpia y, si empata, la más encajada. Si nada
 * cabe y quedan giros, gira la pieza que encaje mejor (gastando giros en la partida) y la devuelve.
 */
export function botMove(game) {
  const best = bestOf(game, game.tray);
  if (best || !(game.spins > 0)) return best;
  for (let turns = 1; turns <= Math.min(3, game.spins); turns++) {
    const tray = game.tray.map((p) => { let q = p; for (let k = 0; q && k < turns; k++) q = rotatePiece(q); return q; });
    const m = bestOf(game, tray);
    if (m) { for (let k = 0; k < turns; k++) rotateSlot(game, m.slot); return m; }
  }
  return null;
}
