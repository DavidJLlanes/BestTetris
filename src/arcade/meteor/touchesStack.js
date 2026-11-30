import { COLS, TOTAL } from '../../config/board.js';
import { METEOR } from './config.js';

/** ¿El meteorito ha llegado a la pila o al fondo? Devuelve la columna del choque o -1. */
export function touchesStack(g, m) {
  const r = METEOR.radius, bottom = m.y + r;
  if (bottom >= TOTAL) return Math.max(0, Math.min(COLS - 1, Math.floor(m.x)));
  const y = Math.floor(bottom);
  if (y < 0) return -1;
  for (const x of [Math.floor(m.x), Math.floor(m.x - r * 0.7), Math.floor(m.x + r * 0.7)]) {
    if (x >= 0 && x < COLS && g.board[y][x]) return x;
  }
  return -1;
}
