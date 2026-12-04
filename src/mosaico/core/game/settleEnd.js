import { goalsDone } from '../goals/goalProgress.js';
import { checkOver } from './checkOver.js';

/**
 * Tras cada pieza: ¿se ha ganado el nivel, se han acabado las piezas o ya no cabe nada?
 * Deja game.won y game.end ('win' | 'pieces' | 'stuck' | 'bomb').
 */
export function settleEnd(game, boom = false) {
  if (boom) { game.over = true; game.end = 'bomb'; return; }
  if (goalsDone(game)) { game.won = true; game.over = true; game.end = 'win'; return; }
  if (game.budget && game.piecesLeft <= 0) { game.over = true; game.end = 'pieces'; return; }
  if (checkOver(game)) game.end = 'stuck';
}
