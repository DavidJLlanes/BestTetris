import { placeStar } from './placeStar.js';
import { raiseClimb } from './raiseClimb.js';
import { fadeRows } from './config.js';

/** Se acaba el tiempo de la estrella: se apaga, sube roca (más filas en niveles altos) y aparece otra. */
export function fadeStar(g) {
  const s = g.custom.star;
  const rows = fadeRows(g.level);
  g.emit('starFade', { x: s.x, y: s.y, rows });
  raiseClimb(g, rows);
  if (!g.over) placeStar(g);
}
