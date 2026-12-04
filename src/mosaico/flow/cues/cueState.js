import { goalProgress } from '../../core/goals/goalProgress.js';

/** Lo que hace falta comparar tras una jugada para sus avisos sonoros: objetivos cumplidos y giros. */
export function cueState(game) {
  return { goals: game.goals.filter((g) => goalProgress(game, g).done).length, spins: game.spins };
}
