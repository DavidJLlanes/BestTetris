import { COLS, TOTAL } from '../../config/board.js';
import { PINBALL } from './config.js';

/** Primera celda sólida (bloque o pieza en juego) que toca la bola, o null. { x, y, piece } */
export function touchCell(g, b, pieceSet) {
  const r = PINBALL.radius;
  for (let y = Math.floor(b.y - r); y <= Math.floor(b.y + r); y++) {
    if (y < 0 || y >= TOTAL) continue;
    for (let x = Math.floor(b.x - r); x <= Math.floor(b.x + r); x++) {
      if (x < 0 || x >= COLS) continue;
      const piece = pieceSet.has(`${x},${y}`);
      if (!piece && !g.board[y][x]) continue;
      const nx = Math.max(x, Math.min(b.x, x + 1)), ny = Math.max(y, Math.min(b.y, y + 1));
      if ((b.x - nx) ** 2 + (b.y - ny) ** 2 < r * r) return { x, y, piece };
    }
  }
  return null;
}
