import { GOAL_KINDS } from '../../core/goals/goalKinds.js';

/** Frase de un objetivo («Limpia 8 filas o columnas»). */
export const goalText = (goal) => GOAL_KINDS[goal.kind].text(goal.need);
