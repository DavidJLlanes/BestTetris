import { normalize } from './normalize.js';

/** Gira las celdas un cuarto de vuelta en el sentido del reloj. */
export const rotateCells = (cells) => normalize(cells.map(([x, y]) => [-y, x]));
