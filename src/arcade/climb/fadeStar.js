import { placeStar } from './placeStar.js';
import { raiseClimb } from './raiseClimb.js';

/** Se acaba el tiempo de la estrella: se apaga, sube una fila de roca y aparece otra. */
export function fadeStar(g) {
  const s = g.custom.star;
  g.emit('starFade', { x: s.x, y: s.y });
  raiseClimb(g, 1);
  if (!g.over) placeStar(g);
}
