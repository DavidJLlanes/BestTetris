import { lineCells } from '../board/lineCells.js';

const NEAR = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];

/**
 * Limpia las líneas teniendo en cuenta lo que hay en cada casilla:
 * piedra → se queda; hielo → pierde una capa (la última se va con el bloque); gema → se recoge;
 * bomba → se desactiva. Después, los candados junto a una casilla limpiada se rompen.
 * Devuelve { cleared: [{ i, color, tile }], hits: [{ i, k, n }] } (hits = golpes que no limpian).
 */
export function resolveClear(game, lines) {
  const { size, grid, tiles } = game;
  const cleared = [], hits = [];
  for (const i of lineCells(size, lines)) {
    const t = tiles[i];
    if (t && t.k === 'stone') { hits.push({ i, k: 'stone' }); continue; }
    if (t && t.k === 'ice' && t.n > 1) { t.n--; hits.push({ i, k: 'ice', n: t.n }); continue; }
    cleared.push({ i, color: grid[i], tile: t || null });
    if (t) {
      if (t.k === 'ice') game.iceBroken++;
      if (t.k === 'gem') game.gems++;
      if (t.k === 'bomb') game.defused++;
    }
    grid[i] = 0; tiles[i] = null;
  }
  const near = new Set();
  cleared.forEach(({ i }) => NEAR.forEach(([dx, dy]) => {
    const x = (i % size) + dx, y = Math.floor(i / size) + dy;
    if (x >= 0 && y >= 0 && x < size && y < size) near.add(y * size + x);
  }));
  for (const i of near) if (tiles[i] && tiles[i].k === 'lock') { tiles[i] = null; game.locksBroken++; hits.push({ i, k: 'lock' }); }
  return { cleared, hits };
}
