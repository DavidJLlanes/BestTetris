/** Cada pieza colocada acerca las bombas a cero. Devuelve las que han estallado (si hay alguna, se pierde). */
export function tickBombs(game) {
  const out = [];
  game.tiles.forEach((t, i) => { if (t && t.k === 'bomb' && --t.n <= 0) out.push(i); });
  return out;
}
