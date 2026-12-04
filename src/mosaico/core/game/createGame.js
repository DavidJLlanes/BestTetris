import { BOARD_SIZE } from '../../config/board.js';
import { FREE_SET } from '../../config/shapes.js';
import { seededRandom } from '../../../util/seededRandom.js';
import { newGrid } from '../board/newGrid.js';
import { dealTray } from '../deal/dealTray.js';
import { SPINS } from '../../config/economy.js';

/**
 * Partida nueva de Mosaico. opts: size, set (formas), seed, mercy (piezas que deben caber en
 * cada tanda), pieces (piezas que da el nivel; sin él no hay límite), goals (objetivos del nivel)
 * preset (bloques que ya hay al empezar: { índice: color }), tiles (obstáculos: { índice: { k, n } })
 * gemRate (probabilidad de que una pieza de la bandeja traiga una gema) y spins (giros; en la
 * partida libre se ganan más limpiando líneas).
 */
export function createGame(opts = {}) {
  const size = opts.size || BOARD_SIZE;
  const seed = opts.seed ?? ((Math.random() * 2 ** 32) >>> 0);
  const grid = newGrid(size);
  Object.entries(opts.preset || {}).forEach(([i, c]) => { grid[+i] = c; });
  const tiles = Array(size * size).fill(null); // lo que lleva cada casilla: gema, hielo, piedra, candado o bomba
  Object.entries(opts.tiles || {}).forEach(([i, t]) => { tiles[+i] = { ...t }; if (t.k === 'stone') grid[+i] = 'D'; });
  const game = {
    size, seed, set: opts.set || FREE_SET, mercy: opts.mercy ?? 2, rng: seededRandom(seed),
    grid, tiles, tray: [], gems: 0, iceBroken: 0, locksBroken: 0, defused: 0, multis: 0, colorLines: {}, gemRate: opts.gemRate || 0, score: 0, lines: 0, placed: 0, combo: 0, bestCombo: 0, idle: 0,
    perfects: 0, over: false, won: false, end: '', time: 0, stuck: '', rescue: false, rescueMore: false, snap: null,
    budget: opts.pieces || 0, piecesLeft: opts.pieces || 0, extra: 0, goals: opts.goals || [],
    spins: opts.spins ?? SPINS.free, spinEvery: opts.pieces ? 0 : SPINS.freeEvery, spinLines: 0,
  };
  dealTray(game);
  return game;
}
