import { SCORE } from '../../config/scoring.js';
import { canPlace } from '../board/canPlace.js';
import { placeCells } from '../board/placeCells.js';
import { fullLines } from '../board/fullLines.js';
import { lineCells } from '../board/lineCells.js';
import { isEmpty } from '../board/isEmpty.js';
import { linePoints } from '../score/linePoints.js';
import { comboMult } from '../score/comboMult.js';
import { dealTray } from '../deal/dealTray.js';
import { settleEnd } from './settleEnd.js';

/**
 * Coloca la pieza del hueco `slot` con su esquina en (x, y). Devuelve lo ocurrido (para los
 * efectos y el sonido) o null si no cabe.
 */
export function playPiece(game, slot, x, y) {
  const piece = game.tray[slot];
  if (game.over || !piece || !canPlace(game.grid, game.size, piece, x, y)) return null;
  const placed = placeCells(game.grid, game.size, piece, x, y);
  const lines = fullLines(game.grid, game.size);
  const n = lines.rows.length + lines.cols.length;
  const cleared = lineCells(game.size, lines).map((i) => ({ i, color: game.grid[i] }));
  cleared.forEach(({ i }) => { game.grid[i] = 0; });
  let points = piece.cells.length * SCORE.perCell, gain = 0;
  if (n) {
    game.combo++; game.idle = 0;
    gain = Math.round(linePoints(n) * comboMult(game.combo));
  } else if (++game.idle >= SCORE.comboGrace) game.combo = 0;
  const perfect = n > 0 && isEmpty(game.grid);
  if (perfect) { gain += SCORE.perfect; game.perfects++; }
  points += gain;
  game.score += points; game.lines += n; game.placed++;
  if (n >= 2) game.multis = (game.multis || 0) + 1;
  if (game.budget) game.piecesLeft--;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  game.tray[slot] = null;
  const refill = game.tray.every((p) => !p);
  if (refill) dealTray(game);
  settleEnd(game);
  return { piece, x, y, placed, lines, n, cleared, points, gain, combo: game.combo, perfect, refill };
}
