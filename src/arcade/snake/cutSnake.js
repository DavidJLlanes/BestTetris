import { crashSnake } from './crashSnake.js';
import { spawnAstro } from './spawnAstro.js';
import { onBody } from './onBody.js';

/**
 * Al fijar una pieza encima de la serpiente: si pilla la cabeza, choca; si pilla el cuerpo,
 * se pierde de ahí a la cola. Un astro tapado se apaga y sale otro.
 */
export function cutSnake(g, p, cells) {
  const c = g.custom, covered = (a) => cells.some(([x, y]) => x === a.x && y === a.y);
  const lost = c.astros.filter(covered);
  if (lost.length) {
    c.astros = c.astros.filter((a) => !covered(a));
    for (const a of lost) { g.emit('astroLost', { x: a.x, y: a.y }); spawnAstro(g); }
  }
  const s = c.snake;
  if (!s) return;
  const hits = cells.map(([x, y]) => onBody(s, x, y)).filter((i) => i >= 0);
  if (!hits.length) return;
  const at = Math.min(...hits);
  if (at <= 1) { crashSnake(g); return; }
  const tail = s.body.splice(at);
  s.prev.length = s.body.length;
  c.grow = 0;
  g.emit('snakeCut', { cells: tail, len: s.body.length });
}
