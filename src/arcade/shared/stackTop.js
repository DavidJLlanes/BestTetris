import { TOTAL } from '../../config/board.js';

/** Primera fila ocupada de una columna (TOTAL si está vacía). */
export function stackTop(board, x) {
  for (let y = 0; y < TOTAL; y++) if (board[y][x]) return y;
  return TOTAL;
}
