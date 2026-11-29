import { COLS, TOTAL } from '../../config/board.js';
import { BREAKER } from './config.js';

/** Muro de colores al fondo del tablero: cada fila de un color, con un hueco por donde se cuela la bola. */
export function seedWall(g) {
  const { wallRows, rowColors } = BREAKER;
  for (let i = 0; i < wallRows; i++) {
    const y = TOTAL - wallRows + i, hole = Math.floor(g.random() * COLS);
    g.board[y] = Array.from({ length: COLS }, (_, x) => (x === hole ? null : rowColors[i % rowColors.length]));
  }
}
