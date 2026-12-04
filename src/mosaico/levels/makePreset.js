import { fullLines } from '../core/board/fullLines.js';

const COLORS = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

/**
 * Bloques que ya hay al empezar un nivel: un dibujo simétrico (como un mosaico a medio hacer)
 * de unas `count` casillas. Nunca deja una fila o columna llena.
 */
export function makePreset(size, count, rng) {
  const grid = Array(size * size).fill(0);
  const color = () => COLORS[Math.floor(rng() * COLORS.length)];
  let guard = 0;
  while (grid.filter(Boolean).length < count && guard++ < 400) {
    const x = Math.floor(rng() * Math.ceil(size / 2)), y = Math.floor(rng() * size), c = color();
    grid[y * size + x] = c; grid[y * size + (size - 1 - x)] = c; // simetría izquierda-derecha
  }
  for (let k = 0; k < 4; k++) {
    const { rows, cols } = fullLines(grid, size);
    rows.forEach((y) => { grid[y * size + Math.floor(rng() * size)] = 0; });
    cols.forEach((x) => { grid[Math.floor(rng() * size) * size + x] = 0; });
  }
  return Object.fromEntries(grid.map((c, i) => [i, c]).filter(([, c]) => c));
}
