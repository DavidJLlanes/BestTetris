import { levelStars } from './levelStars.js';

/** ¿Se puede jugar el nivel n? El 1 siempre; los demás, al superar el anterior. */
export const levelOpen = (n) => n === 1 || levelStars(n - 1) > 0;
