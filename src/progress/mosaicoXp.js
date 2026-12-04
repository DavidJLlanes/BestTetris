/**
 * Experiencia de una partida de Mosaico (tiene su propio juego, sin el evento 'finish'): líneas,
 * piezas y tiempo, con extra por superar el nivel o el reto. Deshacer la reduce a la mitad, como
 * en los demás modos.
 */
export function mosaicoXp(g) {
  const minutes = Math.min(g.time || 0, 1800) / 60;
  let xp = g.lines * 5 + g.placed + minutes * 10 + (g.won ? 100 : 0);
  if (g.undos) xp /= 2;
  return Math.max(1, Math.round(xp));
}
