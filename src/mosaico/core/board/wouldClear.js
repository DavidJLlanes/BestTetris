import { clearableLines } from './clearableLines.js';

/** Filas y columnas que se limpiarían si la pieza se pusiera en (x, y). Para iluminarlas al arrastrar. */
export function wouldClear(game, piece, x, y) {
  const g = game.grid.slice(), size = game.size;
  for (const [cx, cy] of piece.cells) g[(y + cy) * size + x + cx] = piece.color;
  return clearableLines(g, game.tiles, size);
}
