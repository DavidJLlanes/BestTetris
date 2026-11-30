import { inside } from '../shared/isOpen.js';

/** El explorador camina por encima de los bloques: el tablero se ve como un mapa desde arriba. */
export const walkable = (g, x, y) => inside(x, y) && !!g.board[y][x];
