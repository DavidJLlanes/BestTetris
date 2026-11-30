import { COLS, HIDDEN, TOTAL } from '../../config/board.js';

/** ¿La casilla está dentro de la zona visible? */
export const inside = (x, y) => x >= 0 && x < COLS && y >= HIDDEN && y < TOTAL;

/** ¿Casilla visible y vacía (sin bloque fijo ni pieza en juego)? pieceSet = celdas «x,y» de la pieza. */
export const isOpen = (g, x, y, pieceSet = null) => inside(x, y) && !g.board[y][x] && !(pieceSet && pieceSet.has(`${x},${y}`));
