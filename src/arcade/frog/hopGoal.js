import { pieceCells } from '../../core/pieces/pieceCells.js';

/** Dónde está ahora el sitio al que va el salto (las piezas se mueven mientras la rana vuela). */
export function hopGoal(g, t) {
  if (t.kind === 'leaf') {
    const leaf = g.custom.leaves.find((l) => l.id === t.id);
    return leaf ? { x: leaf.x + t.dx, y: leaf.y - 1 } : { x: t.x, y: t.y };
  }
  if (t.kind === 'piece' && g.cur) {
    const x = g.cur.x + t.dx, tops = pieceCells(g.cur).filter(([cx]) => cx === Math.floor(x)).map(([, y]) => y);
    if (tops.length) return { x, y: Math.min(...tops) - 1 };
  }
  return { x: t.x, y: t.y };
}
