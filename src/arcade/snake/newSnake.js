import { COLS, HIDDEN, TOTAL } from '../../config/board.js';
import { SNAKE } from './config.js';

/**
 * Serpiente nueva tumbada en la primera fila libre desde arriba (deja sitio a la pieza),
 * mirando hacia el lado más amplio. Devuelve null si no cabe en ningún sitio.
 */
export function newSnake(g) {
  const n = SNAKE.startLen;
  for (let y = HIDDEN + 3; y < TOTAL; y++) {
    const starts = g.random() < 0.5 ? [1, COLS - 1 - n] : [COLS - 1 - n, 1];
    for (const x0 of starts) {
      const cells = Array.from({ length: n }, (_, i) => x0 + i);
      if (cells.some((x) => g.board[y][x])) continue;
      const right = x0 < COLS / 2;
      const body = (right ? cells.slice().reverse() : cells).map((x) => [x, y]);
      return { body, prev: body.map((p) => p.slice()), dir: [right ? 1 : -1, 0], t: 0, age: 0 };
    }
  }
  return null;
}
