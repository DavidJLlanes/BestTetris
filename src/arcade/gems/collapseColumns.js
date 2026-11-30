import { COLS, TOTAL } from '../../config/board.js';

/**
 * Cascada: en cada columna, lo que había encima de las gemas que estallan baja tantas filas como
 * gemas estallaron debajo (como al limpiar una línea). Los huecos que ya había se quedan: estallar
 * no rellena por arte de magia los agujeros de tu pila. popped = celdas [x, y] que estallaron.
 * Devuelve el tablero nuevo y la lista de caídas { x, from, to, type } para animarlas.
 */
export function collapseColumns(board, popped) {
  const falls = [], gone = Array.from({ length: COLS }, () => []);
  for (const [x, y] of popped) gone[x].push(y);
  for (let x = 0; x < COLS; x++) {
    if (!gone[x].length) continue;
    for (let y = TOTAL - 1; y >= 0; y--) {
      const t = board[y][x], to = y + gone[x].filter((p) => p > y).length;
      if (t && to !== y) falls.push({ x, from: y, to, type: t });
    }
  }
  const next = board.map((row) => row.slice());
  for (const f of falls) next[f.from][f.x] = null;
  for (const f of falls) next[f.to][f.x] = f.type;
  return { board: next, falls };
}
