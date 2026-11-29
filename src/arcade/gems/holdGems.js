import { startPop } from './startPop.js';

/** Al fijar una pieza: si se forma un grupo, la partida espera a que acabe la cascada. */
export const holdGems = (g, tspin) => startPop(g, 1, tspin);
