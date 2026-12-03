import { LINE_PLAYS, EXTRA_PLAYS, BY_LINES } from '../config/plays.js';

/** Jugada por número de líneas (4 o más cuentan como cuádruple). */
export const lineKind = (lines) => BY_LINES[Math.min(lines, 4) - 1];

/** Puntos y mult de una jugada de líneas a su nivel. */
export function lineValues(kind, level = 1) {
  const p = LINE_PLAYS[kind], n = level - 1;
  return { pts: p.pts + n * p.up.pts, mult: p.mult + n * p.up.mult };
}

/** Puntos y × de una jugada extra a su nivel (la escalera multiplica por sus pasos). */
export function extraValues(id, level = 1, steps = 1) {
  const e = EXTRA_PLAYS[id], n = level - 1;
  const pts = e.pts + n * e.up.pts, x = e.x + n * e.up.x;
  if (e.perStep) return { pts: pts * steps, x: 1 + x * steps };
  return { pts, x };
}
