import { COLS, HIDDEN } from '../../config/board.js';
import { pieceCells } from '../../core/pieces/pieceCells.js';
import { stackTop } from '../shared/stackTop.js';
import { FROG } from './config.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/**
 * Sitios a los que puede saltar la rana desde (f.x, f.y): la orilla de arriba si está al alcance,
 * las piezas flotantes (donde estarán al caer), tu pieza en juego y escalones más altos de la pila.
 */
export function hopTargets(g, f) {
  const out = [], { reach, side, hop } = FROG;
  const ok = (x, y) => y <= f.y - 1 && f.y - y <= reach && Math.abs(x - f.x) <= side && y >= HIDDEN - 1;
  if (f.y - HIDDEN <= reach) out.push({ kind: 'bank', x: f.x, y: HIDDEN - 1 });
  for (const leaf of g.custom.leaves) {
    const lx = clamp(leaf.x + leaf.vx * hop, 0, COLS - leaf.w), ly = leaf.y + leaf.vy * hop;
    const x = clamp(f.x, lx + 0.5, lx + leaf.w - 0.5), y = ly - 1;
    if (ok(x, y) && !g.board[Math.max(0, Math.floor(y))]?.[Math.floor(x)]) out.push({ kind: 'leaf', id: leaf.id, dx: x - leaf.x, x, y });
  }
  if (g.cur) {
    const tops = new Map();
    for (const [x, y] of pieceCells(g.cur)) if (!tops.has(x) || y < tops.get(x)) tops.set(x, y);
    for (const [x, y] of tops) if (ok(x + 0.5, y - 1)) out.push({ kind: 'piece', dx: x + 0.5 - g.cur.x, x: x + 0.5, y: y - 1 });
  }
  for (let x = Math.max(0, Math.floor(f.x) - 2); x <= Math.min(COLS - 1, Math.floor(f.x) + 2); x++) {
    const y = stackTop(g.board, x) - 1;
    if (ok(x + 0.5, y)) out.push({ kind: 'ground', x: x + 0.5, y });
  }
  return out;
}
