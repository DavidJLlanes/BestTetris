import { canPlace } from '../core/board/canPlace.js';
import { wouldClear } from '../core/board/wouldClear.js';

/** Encaja el cursor de teclado o mando dentro del tablero para la pieza elegida y calcula su avance. */
export function cursorTarget(game, cursor) {
  const piece = game.tray[cursor.slot];
  if (!piece) { cursor.target = null; return; }
  cursor.x = Math.max(0, Math.min(game.size - piece.w, cursor.x));
  cursor.y = Math.max(0, Math.min(game.size - piece.h, cursor.y));
  const valid = canPlace(game.grid, game.size, piece, cursor.x, cursor.y);
  cursor.target = { x: cursor.x, y: cursor.y, valid, lines: valid ? wouldClear(game.grid, game.size, piece, cursor.x, cursor.y) : { rows: [], cols: [] } };
}
