import { fullLines } from '../core/board/fullLines.js';

const COLORS = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

/**
 * Pone los obstáculos de un nivel. specs: [{ k, count, n }]. La piedra va en casillas vacías y en
 * parejas simétricas; lo demás (gema, hielo, candado, bomba) va sobre un bloque, que se crea si
 * hace falta. Al final ninguna fila ni columna queda llena. Cambia `preset` y devuelve los obstáculos.
 */
export function makeTiles(size, preset, specs, rng) {
  const tiles = {};
  const free = (i) => !preset[i] && !tiles[i];
  const any = (ok) => { for (let t = 0; t < 300; t++) { const i = Math.floor(rng() * size * size); if (ok(i)) return i; } return -1; };
  for (const s of specs) {
    for (let c = 0; c < s.count; c++) {
      if (s.k === 'stone') {
        const i = any((j) => free(j) && (j % size) < size / 2);
        if (i < 0) break;
        const mirror = Math.floor(i / size) * size + (size - 1 - (i % size));
        tiles[i] = { k: 'stone' }; if (free(mirror) && c + 1 < s.count) { tiles[mirror] = { k: 'stone' }; c++; }
        continue;
      }
      const onBlock = rng() < 0.6 ? any((j) => preset[j] && !tiles[j]) : -1;
      const i = onBlock >= 0 ? onBlock : any(free);
      if (i < 0) break;
      if (!preset[i]) preset[i] = COLORS[Math.floor(rng() * COLORS.length)];
      tiles[i] = s.n ? { k: s.k, n: s.n(c) } : { k: s.k };
    }
  }
  const grid = Array.from({ length: size * size }, (_, i) => (preset[i] || (tiles[i] ? 'D' : 0)));
  for (let k = 0; k < 6; k++) {
    const { rows, cols } = fullLines(grid, size);
    if (!rows.length && !cols.length) break;
    const cut = (list) => { const j = list.filter((i) => !tiles[i]); const i = j.length ? j[Math.floor(rng() * j.length)] : list[0]; grid[i] = 0; delete preset[i]; delete tiles[i]; };
    rows.forEach((y) => cut(Array.from({ length: size }, (_, x) => y * size + x)));
    cols.forEach((x) => cut(Array.from({ length: size }, (_, y) => y * size + x)));
  }
  return tiles;
}
