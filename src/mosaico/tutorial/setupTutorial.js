import { makePiece } from '../core/shapes/makePiece.js';
import { tut } from './tutorialState.js';

const ROW = [0, 1, 6, 7]; // la fila de abajo, con un hueco de cuatro en medio

/** Prepara la partida del tutorial: fila de abajo casi llena y la barra a mano en la bandeja. */
export function setupTutorial(game) {
  const y = game.size - 1;
  game.grid.fill(0);
  ROW.map((x) => (x > 3 ? x + game.size - 8 : x)).forEach((x, k) => { game.grid[y * game.size + x] = 'JSZL'[k]; });
  game.tray[0] = makePiece('barra');
  Object.assign(tut, { on: true, step: 0, placed: 0, again: false, t: 0 });
}
