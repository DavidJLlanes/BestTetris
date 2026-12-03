import { highestRow } from '../../core/board/highestRow.js';
import { TOTAL } from '../../config/board.js';
import { isSpin } from './isSpin.js';

/** Al fijar una pieza: sus bloques recuerdan su carta y se apunta cómo se colocó (para la jugada). */
export function lockCard(g, p, cells, hard) {
  const c = g.custom, card = c.curCard;
  cells.forEach(([x, y]) => { if (y >= 0) c.grid[y][x] = card ? card.u : null; });
  c.lock = {
    piece: p.type, card, hard: !!hard, fromHold: c.fromHold,
    spin: isSpin(g, p, cells, null), height: TOTAL - highestRow(g.board),
  };
  c.curCard = null;
}
