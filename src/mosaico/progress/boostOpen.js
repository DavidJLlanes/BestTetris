import { nextLevel } from './nextLevel.js';

/** ¿Está abierto ya este potenciador? Se abre al llegar a su nivel de la ciudad. */
export const boostOpen = (b) => nextLevel() >= b.from;
