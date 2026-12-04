import { GOAL_KINDS } from './goalKinds.js';

/** Progreso de un objetivo: { have, need, done, label }. */
export function goalProgress(game, goal) {
  const k = GOAL_KINDS[goal.kind];
  const have = Math.min(goal.need, k.value(game, goal));
  return { have, need: goal.need, done: have >= goal.need, label: k.label(goal) };
}

/** ¿Están cumplidos todos los objetivos? (una partida libre no tiene ninguno) */
export const goalsDone = (game) => game.goals.length > 0 && game.goals.every((g) => goalProgress(game, g).done);
