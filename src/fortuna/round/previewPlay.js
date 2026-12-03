import { collides } from '../../core/pieces/collides.js';
import { pieceCells } from '../../core/pieces/pieceCells.js';
import { findFullRows } from '../../core/board/findFullRows.js';
import { highestRow } from '../../core/board/highestRow.js';
import { TOTAL } from '../../config/board.js';
import { buildPlay } from './buildPlay.js';
import { scoreCascade } from '../score/scoreCascade.js';
import { extraState } from './scoreRound.js';

/**
 * Lo que valdría la jugada si la pieza cayera ahora donde marca su sombra: { name, total } o null
 * si no limpia líneas. Trabaja sobre copias: no cambia la partida ni el estado de los talismanes.
 */
export function previewPlay(g) {
  const p = g.cur, c = g.custom;
  if (!p || g.clearing || g.over) return null;
  let y = p.y;
  while (!collides(g.board, p, p.rot, p.x, y + 1)) y++;
  const board = g.board.map((r) => r.slice()), grid = c.grid.map((r) => r.slice());
  const u = c.curCard ? c.curCard.u : null;
  for (const [x, yy] of pieceCells(p, p.rot, p.x, y)) if (yy >= 0) { board[yy][x] = p.type; grid[yy][x] = u; }
  const rows = findFullRows(board);
  if (!rows.length) return null;
  const lock = { piece: p.type, card: c.curCard, hard: true, fromHold: c.fromHold, spin: false, height: TOTAL - highestRow(board) };
  const play = buildPlay({ board, custom: { ...c, grid, lock, streak: c.streak + 1 } }, rows, null);
  const out = scoreCascade(play, {
    levels: c.run.levels, talismans: structuredClone(c.run.talismans), coins: c.run.coins + c.coins,
    left: Math.max(0, c.limit - g.stats.pieces - 1), deckSize: c.run.deck.length, mute: c.mute, noSimple: c.noSimple, noMods: c.noMods, rng: () => 1, boost: c.boost, ...extraState(c),
  });
  return { name: out.name, total: out.total };
}
