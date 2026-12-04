import { canPlace } from '../core/board/canPlace.js';
import { wouldClear } from '../core/board/wouldClear.js';

const NEAR = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];

/**
 * Casilla donde quedaría la pieza si su esquina está en (px, py) (píxeles). Con margen de error:
 * si justo ahí no cabe pero sí a una casilla de distancia, se ajusta sola. null si está lejos del tablero.
 */
export function targetFor(game, layout, piece, px, py) {
  const { board, cell } = layout;
  const fx = (px - board.x) / cell, fy = (py - board.y) / cell;
  if (fx < -piece.w * 0.6 || fy < -piece.h * 0.6 || fx > game.size - piece.w * 0.4 || fy > game.size - piece.h * 0.4) return null;
  const bx = Math.round(fx), by = Math.round(fy);
  const ranked = NEAR.map(([dx, dy]) => [bx + dx, by + dy]).sort((a, b) => Math.hypot(a[0] - fx, a[1] - fy) - Math.hypot(b[0] - fx, b[1] - fy));
  for (const [x, y] of ranked) {
    if (Math.hypot(x - fx, y - fy) > 1.05) break;
    if (canPlace(game.grid, game.size, piece, x, y)) return { x, y, valid: true, lines: wouldClear(game.grid, game.size, piece, x, y) };
  }
  const cx = Math.max(0, Math.min(game.size - piece.w, bx)), cy = Math.max(0, Math.min(game.size - piece.h, by));
  return { x: cx, y: cy, valid: false, lines: { rows: [], cols: [] } };
}
