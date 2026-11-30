import { COLS, HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { CLIMB, starLife } from './config.js';

/** Estrella nueva unas filas por encima de la pila, lejos del héroe. Queda fija en el cielo. */
export function placeStar(g) {
  const c = g.custom, h = c.hero, [lo, hi] = CLIMB.rise;
  const cols = Array.from({ length: COLS }, (_, x) => x);
  const far = cols.filter((x) => Math.abs(x - h.x) >= 3);
  const pool = far.length ? far : cols;
  const x = pool[Math.floor(g.random() * pool.length)];
  const top = Math.min(...[x - 1, x, x + 1].filter((v) => v >= 0 && v < COLS).map((v) => stackTop(g.board, v)));
  const y = Math.max(HIDDEN + 2, top - 1 - lo - Math.floor(g.random() * (hi - lo + 1)));
  const life = starLife(g.stats.stars || 0);
  c.star = { x, y, t: life, life, age: 0 };
  g.emit('starOpen', { x, y });
}
