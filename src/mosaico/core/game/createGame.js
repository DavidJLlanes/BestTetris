import { BOARD_SIZE } from '../../config/board.js';
import { FREE_SET } from '../../config/shapes.js';
import { seededRandom } from '../../../util/seededRandom.js';
import { newGrid } from '../board/newGrid.js';
import { dealTray } from '../deal/dealTray.js';

/**
 * Partida nueva de Mosaico. opts: size, set (formas), seed, mercy (piezas que deben caber en
 * cada tanda), pieces (piezas que da el nivel; sin él no hay límite), goals (objetivos del nivel)
 * y preset (bloques que ya hay al empezar: { índice: color }).
 */
export function createGame(opts = {}) {
  const size = opts.size || BOARD_SIZE;
  const seed = opts.seed ?? ((Math.random() * 2 ** 32) >>> 0);
  const grid = newGrid(size);
  Object.entries(opts.preset || {}).forEach(([i, c]) => { grid[+i] = c; });
  const game = {
    size, seed, set: opts.set || FREE_SET, mercy: opts.mercy ?? 2, rng: seededRandom(seed),
    grid, tray: [], score: 0, lines: 0, placed: 0, combo: 0, bestCombo: 0, idle: 0,
    perfects: 0, over: false, won: false, end: '', time: 0,
    budget: opts.pieces || 0, piecesLeft: opts.pieces || 0, goals: opts.goals || [],
  };
  dealTray(game);
  return game;
}
