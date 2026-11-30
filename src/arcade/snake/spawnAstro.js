import { COLS, HIDDEN, TOTAL } from '../../config/board.js';
import { isOpen } from '../shared/isOpen.js';
import { pieceCellSet } from '../shared/pieceCellSet.js';
import { floodCount } from './floodCount.js';
import { onBody } from './onBody.js';
import { astroLife } from './config.js';

/**
 * Pone un astro en una casilla libre, lejos de la cabeza y, si puede, en una zona a la que
 * la serpiente llega (las dos filas de arriba quedan para la pieza que entra).
 */
export function spawnAstro(g) {
  const c = g.custom, s = c.snake, pieceSet = pieceCellSet(g), all = [];
  for (let y = HIDDEN + 2; y < TOTAL; y++) for (let x = 0; x < COLS; x++) {
    if (!isOpen(g, x, y, pieceSet) || onBody(s, x, y) >= 0 || c.astros.some((a) => a.x === x && a.y === y)) continue;
    const far = !s || Math.abs(x - s.body[0][0]) + Math.abs(y - s.body[0][1]) >= 4;
    all.push({ x, y, far });
  }
  if (!all.length) return null;
  let pool = all.filter((p) => p.far);
  if (s) {
    const blocked = new Set(s.body.map(([x, y]) => `${x},${y}`));
    const room = (p) => floodCount(g, p.x, p.y, blocked, pieceSet, s.body.length + 6) > s.body.length;
    const good = pool.filter(room);
    if (good.length) pool = good;
  }
  if (!pool.length) pool = all;
  const p = pool[Math.floor(g.random() * pool.length)];
  const astro = { x: p.x, y: p.y, age: 0, life: astroLife(g.level), spin: g.random() * 6 };
  c.astros.push(astro);
  return astro;
}
