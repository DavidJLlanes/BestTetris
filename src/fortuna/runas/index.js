import roundRunas from './roundRunas.js';
import shopRunas from './shopRunas.js';

/** Runas: de un solo uso, se guardan en sus huecos y se usan cuando quieras (las de ronda, jugando). */
export const RUNAS = [...roundRunas, ...shopRunas];
export const runaById = (id) => RUNAS.find((r) => r.id === id);
export const RUNA_SLOTS = 2;
