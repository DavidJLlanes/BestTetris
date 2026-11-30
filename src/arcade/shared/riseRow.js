import { COLS, TOTAL } from '../../config/board.js';
import { raiseWith } from './raiseWith.js';

/**
 * Sube una fila desde abajo con `holes` huecos (o alguno menos si coinciden); si se da `colors`, sus bloques son de esos tipos de pieza
 * (gemas o ladrillos que tu mecánica puede quitar) en vez de roca.
 */
export function riseRow(g, colors = null, holes = 1, shift = () => {}) {
  raiseWith(g, 1, shift);
  if (!colors || g.over) return;
  const row = g.board[TOTAL - 1];
  for (let i = 1; i < holes; i++) row[Math.floor(g.random() * COLS)] = null; // más huecos: no es una línea regalada
  for (let x = 0; x < COLS; x++) if (row[x]) row[x] = colors[Math.floor(g.random() * colors.length)];
}
