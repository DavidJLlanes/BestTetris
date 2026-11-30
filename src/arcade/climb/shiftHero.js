/** Mueve al héroe con el tablero (f(y) da la fila nueva). La estrella no: está fija en el cielo. */
export function shiftHero(g, f) {
  const h = g.custom.hero, dy = f(h.y) - h.y;
  if (!dy) return;
  h.y += dy;
  h.fy += dy;
  g.custom.route = null;
}
