import { hopTargets } from './hopTargets.js';

/** El mejor salto: el que deja a la rana más arriba (y, si empatan, el más corto). null si no hay ninguno. */
export function chooseHop(g, f) {
  let best = null;
  for (const t of hopTargets(g, f)) {
    const score = t.y + Math.abs(t.x - f.x) * 0.05 + (t.kind === 'piece' ? 0.3 : 0); // tu pieza baja: mejor otra cosa
    if (!best || score < best.score) best = { ...t, score };
  }
  return best;
}
