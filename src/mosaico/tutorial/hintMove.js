import { canPlace } from '../core/board/canPlace.js';
import { wouldClear } from '../core/board/wouldClear.js';

/** Jugada que enseña la mano del tutorial: la que más líneas limpia (y, si no, la más baja). */
export function hintMove(game) {
  let best = null;
  game.tray.forEach((p, slot) => {
    if (!p) return;
    for (let y = 0; y <= game.size - p.h; y++) for (let x = 0; x <= game.size - p.w; x++) {
      if (!canPlace(game.grid, game.size, p, x, y)) continue;
      const l = wouldClear(game, p, x, y);
      const v = (l.rows.length + l.cols.length) * 1000 + y * 10 + p.cells.length;
      if (!best || v > best.v) best = { slot, x, y, v, piece: p };
    }
  });
  return best;
}
