import { BOARD_SIZE } from '../../config/board.js';
import { FREE_SET } from '../../config/shapes.js';
import { seededRandom } from '../../../util/seededRandom.js';
import { newGrid } from '../board/newGrid.js';
import { dealTray } from '../deal/dealTray.js';

/** Partida nueva de Mosaico. opts: size, set (formas), seed, mercy (piezas que deben caber en cada tanda). */
export function createGame(opts = {}) {
  const size = opts.size || BOARD_SIZE;
  const seed = opts.seed ?? ((Math.random() * 2 ** 32) >>> 0);
  const game = {
    size, seed, set: opts.set || FREE_SET, mercy: opts.mercy ?? 2, rng: seededRandom(seed),
    grid: newGrid(size), tray: [], score: 0, lines: 0, placed: 0, combo: 0, bestCombo: 0, idle: 0,
    perfects: 0, over: false, time: 0,
  };
  dealTray(game);
  return game;
}
