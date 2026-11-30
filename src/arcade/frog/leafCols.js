import { COLS } from '../../config/board.js';

/** Columnas del tablero que pisa ahora una pieza flotante (puede estar entre dos). */
export function leafCols(leaf) {
  const out = [];
  for (let x = Math.floor(leaf.x); x <= Math.floor(leaf.x + leaf.w - 0.001); x++) if (x >= 0 && x < COLS) out.push(x);
  return out;
}
