import { playSfx } from '../../../audio/index.js';
import { cueState } from './cueState.js';

/**
 * Avisos sonoros tras una jugada: un objetivo cumplido (si aún no se ha ganado), un giro ganado en la
 * partida libre y el tictac de una bomba a punto de estallar.
 */
export function playCues(game, before) {
  if (game.over) return;
  const now = cueState(game);
  if (now.goals > before.goals) playSfx('mGoal');
  if (now.spins > before.spins) playSfx('mSpin');
  if (game.tiles.some((t) => t && t.k === 'bomb' && t.n === 1)) playSfx('mTick');
}
