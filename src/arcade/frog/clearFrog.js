import { afterClear } from '../shared/afterClear.js';

/** Al quitar filas, la rana que está sobre la pila baja con ella (si su suelo se va, luego cae). */
export function clearFrog(g, rows) {
  const f = g.custom.frog;
  if (f && f.on.kind === 'ground' && !f.hop) f.y = afterClear(Math.round(f.y), rows);
  return rows;
}
