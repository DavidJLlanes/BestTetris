import { SCORE } from '../../config/scoring.js';

/** Puntos base por limpiar n filas y columnas a la vez. */
export function linePoints(n) {
  const t = SCORE.lines;
  return n < t.length ? t[n] : t[t.length - 1] + (n - t.length + 1) * 700;
}
