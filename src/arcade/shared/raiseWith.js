import { raiseGarbage } from '../../core/game/raiseGarbage.js';

/**
 * Sube n filas de roca y mueve con ellas lo que el modo tenga apoyado en el tablero
 * (shift(dy) recibe -n). Si hay una limpieza en marcha, se deja para cuando acabe.
 */
export function raiseWith(g, n, shift) {
  if (g.clearing) { g.custom.owedRows = (g.custom.owedRows || 0) + n; return; }
  shift(-n);
  raiseGarbage(g, n, g.random);
}

/** Sube las filas que se debían de una limpieza (llamar en onTick cuando ya no hay limpieza). */
export function payOwedRows(g, shift) {
  const c = g.custom;
  if (!c.owedRows || g.clearing) return;
  const n = c.owedRows;
  c.owedRows = 0;
  raiseWith(g, n, shift);
}
