import { pieceCells } from '../../core/pieces/pieceCells.js';

/** Celdas de la pieza activa como conjunto «x,y» (para saber al instante si algo la toca). */
export function pieceCellSet(g) {
  return g.cur ? new Set(pieceCells(g.cur).map(([x, y]) => `${x},${y}`)) : new Set();
}
