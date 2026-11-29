import { findFullRows } from '../board/findFullRows.js';
import { applyScore } from './applyScore.js';
import { spawn } from './spawn.js';

/** Filas completas que se pueden limpiar: un modo puede retener algunas (hielo del Viaje). */
const clearable = (g, rows) => (g.hooks.filterRows ? g.hooks.filterRows(g, rows) : rows);

/** Tras fijar una pieza: puntúa las filas completas y lanza su limpieza, o saca la siguiente pieza. */
export function settleLock(g, tspin = null) {
  const rows = clearable(g, findFullRows(g.board));
  applyScore(g, rows.length, tspin);
  if (rows.length) {
    g.clearing = { rows, t: 0 };
    g.emit('clear', { rows, types: rows.map((y) => g.board[y].slice()) });
  } else {
    spawn(g);
  }
}
