import { SCORE } from '../../config/scoring.js';

/** Multiplicador por combo: el 1.º limpiado vale ×1, el 2.º seguido ×1,5, el 3.º ×2… */
export const comboMult = (combo) => 1 + Math.max(0, combo - 1) * SCORE.comboStep;
