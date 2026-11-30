import { TOTAL } from '../../config/board.js';
import { isOpen } from '../shared/isOpen.js';

/** ¿Puede estar de pie en (x, y)? Casilla libre con un bloque debajo (o el fondo del tablero). */
export const canStand = (g, x, y, pieceSet) => isOpen(g, x, y, pieceSet) && (y === TOTAL - 1 || !!g.board[y + 1][x]);
