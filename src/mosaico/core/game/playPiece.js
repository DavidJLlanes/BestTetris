import { SCORE } from '../../config/scoring.js';
import { canPlace } from '../board/canPlace.js';
import { placeCells } from '../board/placeCells.js';
import { clearableLines } from '../board/clearableLines.js';
import { isEmpty } from '../board/isEmpty.js';
import { linePoints } from '../score/linePoints.js';
import { comboMult } from '../score/comboMult.js';
import { dealTray } from '../deal/dealTray.js';
import { resolveClear } from '../tiles/resolveClear.js';
import { tickBombs } from '../tiles/tickBombs.js';
import { settleEnd } from './settleEnd.js';
import { takeSnap } from './snapshot.js';
import { SPINS } from '../../config/economy.js';

/**
 * Coloca la pieza del hueco `slot` con su esquina en (x, y). Devuelve lo ocurrido (para los
 * efectos y el sonido) o null si no cabe.
 */
export function playPiece(game, slot, x, y) {
  const piece = game.tray[slot];
  if (game.over || !piece || !canPlace(game.grid, game.size, piece, x, y)) return null;
  game.snap = game.undoable ? takeSnap(game) : null; // para el potenciador Deshacer
  const placed = placeCells(game.grid, game.size, piece, x, y);
  if (piece.gem >= 0) game.tiles[placed[piece.gem]] = { k: 'gem' }; // la pieza traía una gema
  const lines = clearableLines(game.grid, game.tiles, game.size);
  const n = lines.rows.length + lines.cols.length;
  const { cleared, hits } = resolveClear(game, lines);
  let points = piece.cells.length * SCORE.perCell, gain = 0;
  if (n) {
    game.combo++; game.idle = 0;
    gain = Math.round(linePoints(n) * comboMult(game.combo));
    game.colorLines[piece.color] = (game.colorLines[piece.color] || 0) + n; // misiones de color
  } else if (++game.idle >= SCORE.comboGrace) game.combo = 0;
  const perfect = n > 0 && isEmpty(game.grid);
  if (perfect) { gain += SCORE.perfect; game.perfects++; }
  points += gain;
  game.score += points; game.lines += n; game.placed++;
  if (n >= 2) game.multis++;
  if (game.spinEvery && n) { // partida libre: un giro más cada tantas líneas
    game.spinLines += n;
    while (game.spinLines >= game.spinEvery) { game.spinLines -= game.spinEvery; game.spins = Math.min(SPINS.freeMax, game.spins + 1); }
  }
  if (game.budget) game.piecesLeft--;
  game.bestCombo = Math.max(game.bestCombo, game.combo);
  const boom = tickBombs(game);
  game.tray[slot] = null;
  const refill = game.tray.every((p) => !p);
  if (refill) dealTray(game);
  settleEnd(game, boom.length > 0);
  return { piece, x, y, placed, lines, n, cleared, hits, boom, points, gain, combo: game.combo, perfect, refill };
}
