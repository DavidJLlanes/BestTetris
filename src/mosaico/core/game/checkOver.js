import { fitsAnywhere } from '../board/fitsAnywhere.js';

/** Termina la partida si ninguna pieza de la bandeja cabe en el tablero. */
export function checkOver(game) {
  const left = game.tray.filter(Boolean);
  game.over = left.length > 0 && !left.some((p) => fitsAnywhere(game.grid, game.size, p));
  return game.over;
}
