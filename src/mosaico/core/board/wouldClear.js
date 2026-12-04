import { fullLines } from './fullLines.js';

/** Filas y columnas que se limpiarían si la pieza se pusiera en (x, y). Para iluminarlas al arrastrar. */
export function wouldClear(grid, size, piece, x, y) {
  const g = grid.slice();
  for (const [cx, cy] of piece.cells) g[(y + cy) * size + x + cx] = piece.color;
  return fullLines(g, size);
}
