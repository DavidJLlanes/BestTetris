import { COLS } from '../../config/board.js';
import { lineKind } from '../score/playValues.js';

/**
 * Describe la jugada que acaba de pasar a partir de las filas completas: líneas, bloques con su
 * carta, líneas de color, tablero limpio, escalera y cómo se colocó la pieza.
 */
export function buildPlay(g, rows, tspin) {
  const c = g.custom, lock = c.lock || {};
  const byU = new Map(c.run.deck.map((card) => [card.u, card]));
  const cells = [];
  for (const y of rows) for (let x = 0; x < COLS; x++) cells.push({ x, y, t: g.board[y][x], u: c.grid[y][x] });
  const color = rows.some((y) => g.board[y].every((t) => t && t === g.board[y][0] && t !== 'G'));
  const clean = g.board.every((row, y) => rows.includes(y) || row.every((t) => !t));
  const seen = new Set(), modCards = [];
  for (const cell of cells) {
    const card = cell.u && byU.get(cell.u);
    if (card && (card.mod || card.seal) && !seen.has(card.u)) { seen.add(card.u); modCards.push({ u: card.u, mod: card.mod || null, seal: card.seal || null }); }
  }
  return {
    lines: rows.length, kind: lineKind(rows.length), cells, color, clean,
    spin: tspin === 'full' || !!lock.spin, streak: Math.max(0, c.streak),
    piece: lock.piece, hard: !!lock.hard, fromHold: !!lock.fromHold,
    heightBefore: lock.height || 0, heightAfter: Math.max(0, (lock.height || 0) - rows.length),
    modCards, mods: modCards.filter((m) => m.mod).map((m) => m.mod), modded: modCards.filter((m) => m.mod).length, nth: c.nth,
  };
}
