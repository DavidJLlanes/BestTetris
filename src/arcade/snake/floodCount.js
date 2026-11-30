import { isOpen } from '../shared/isOpen.js';

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/** Casillas libres a las que se llega desde (x, y) sin pasar por blocked (corta al llegar a cap). */
export function floodCount(g, x, y, blocked, pieceSet, cap = 60) {
  const seen = new Set([`${x},${y}`]), stack = [[x, y]];
  while (stack.length && seen.size < cap) {
    const [cx, cy] = stack.pop();
    for (const [dx, dy] of DIRS) {
      const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
      if (seen.has(k) || blocked.has(k) || !isOpen(g, nx, ny, pieceSet)) continue;
      seen.add(k);
      stack.push([nx, ny]);
    }
  }
  return seen.size;
}
