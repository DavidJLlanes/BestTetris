import { fullLines } from './fullLines.js';

/** Filas y columnas llenas que de verdad se limpian: una línea con un candado no se puede limpiar. */
export function clearableLines(grid, tiles, size) {
  const { rows, cols } = fullLines(grid, size);
  if (!tiles) return { rows, cols };
  const locked = (i) => tiles[i] && tiles[i].k === 'lock';
  return {
    rows: rows.filter((y) => !Array.from({ length: size }, (_, x) => y * size + x).some(locked)),
    cols: cols.filter((x) => !Array.from({ length: size }, (_, y) => y * size + x).some(locked)),
  };
}
