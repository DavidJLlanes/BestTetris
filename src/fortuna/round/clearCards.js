import { removeRows } from '../../core/board/removeRows.js';

/** Al quitar filas, la rejilla de cartas baja igual que el tablero (gancho resolveClear). */
export function clearCards(g, rows) {
  g.custom.grid = removeRows(g.custom.grid, rows).board;
  return rows;
}
