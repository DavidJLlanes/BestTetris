/**
 * Golpe de un potenciador en la casilla i: se lleva lo que haya, salvo el hielo doble (pierde una
 * capa) y el candado (se rompe y deja su bloque). Suma gemas, hielo, candados y bombas a la partida.
 * Devuelve { cleared } o { hit } o null si la casilla estaba vacía.
 */
export function smashCell(game, i) {
  const { grid, tiles } = game, t = tiles[i];
  if (t && t.k === 'ice' && t.n > 1) { t.n--; return { hit: { i, k: 'ice', n: t.n } }; }
  if (t && t.k === 'lock') { tiles[i] = null; game.locksBroken++; return { hit: { i, k: 'lock' } }; }
  if (!grid[i] && !t) return null;
  if (t && t.k === 'ice') game.iceBroken++;
  if (t && t.k === 'gem') game.gems++;
  if (t && t.k === 'bomb') game.defused++;
  const cleared = { i, color: grid[i] || 'X', tile: t || null };
  grid[i] = 0; tiles[i] = null;
  return { cleared };
}
