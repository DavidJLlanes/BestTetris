import { goalsDone } from '../goals/goalProgress.js';
import { noMoves } from './noMoves.js';

/**
 * Tras cada pieza o potenciador: ¿se ha ganado el nivel, se han acabado las piezas o ya no cabe nada?
 * Deja game.won y game.end ('win' | 'pieces' | 'stuck' | 'bomb'). Si no cabe nada pero el jugador
 * tiene con qué salir (game.rescue), o se acaban las piezas y puede comprar más (game.rescueMore),
 * la partida espera en game.stuck ('moves' | 'pieces') en vez de acabar.
 */
export function settleEnd(game, boom = false) {
  game.stuck = '';
  if (goalsDone(game)) { game.won = true; game.over = true; game.end = 'win'; return; } // ganar pesa más que la bomba de la misma jugada
  if (boom) { game.over = true; game.end = 'bomb'; return; }
  if (game.budget && game.piecesLeft <= 0) {
    if (game.rescueMore) game.stuck = 'pieces';
    else { game.over = true; game.end = 'pieces'; }
    return;
  }
  if (!noMoves(game)) return;
  if (game.rescue) game.stuck = 'moves';
  else { game.over = true; game.end = 'stuck'; }
}
