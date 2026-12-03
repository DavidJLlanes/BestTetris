import roundRunas from './roundRunas.js';
import shopRunas from './shopRunas.js';
import arcanas from './arcanas.js';

/** Runas: de un solo uso, se guardan en sus huecos y se usan cuando quieras (las de ronda, jugando). */
export const RUNAS = [...roundRunas, ...shopRunas];
/** Runas arcanas: solo en el Sobre arcano (no salen sueltas ni en los demás sobres). */
export const ARCANAS = arcanas;
export const runaById = (id) => RUNAS.find((r) => r.id === id) || ARCANAS.find((r) => r.id === id);
export const RUNA_SLOTS = 2;
