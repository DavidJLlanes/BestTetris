import { TOTAL } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';
import { leafCols } from './leafCols.js';

/** Filas que le quedan a una pieza flotante hasta posarse en la pila. */
export const leafGap = (g, leaf) => Math.min(...leafCols(leaf).map((x) => stackTop(g.board, x)), TOTAL) - (leaf.y + 1);
