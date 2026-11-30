import { COLS, TOTAL } from '../../config/board.js';

/**
 * Laberinto de pasarelas de roca (visto desde arriba) en las filas de abajo: nodos en columnas
 * y filas pares unidos por un árbol al azar, así de cualquier punto se llega a cualquier otro.
 */
export function carveMaze(g, rows, type = 'G') {
  const top = TOTAL - rows, nx = Math.ceil(COLS / 2), ny = Math.ceil(rows / 2);
  const cell = (i, j) => [i * 2, TOTAL - 1 - j * 2];
  const set = (x, y) => { if (x >= 0 && x < COLS && y >= top) g.board[y][x] = type; };
  const seen = new Set(['0,0']), stack = [[0, 0]];
  set(...cell(0, 0));
  while (stack.length) {
    const [i, j] = stack[stack.length - 1];
    const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([di, dj]) => [i + di, j + dj])
      .filter(([a, b]) => a >= 0 && a < nx && b >= 0 && b < ny && !seen.has(`${a},${b}`));
    if (!opts.length) { stack.pop(); continue; }
    const [a, b] = opts[Math.floor(g.random() * opts.length)];
    seen.add(`${a},${b}`);
    const [x0, y0] = cell(i, j), [x1, y1] = cell(a, b);
    set((x0 + x1) / 2, (y0 + y1) / 2);
    set(x1, y1);
    stack.push([a, b]);
  }
}
