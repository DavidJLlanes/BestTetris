import { HIDDEN } from '../../config/board.js';
import { stackTop } from '../shared/stackTop.js';

/** Pone la rana de pie sobre la pila en la columna x (al empezar y tras cada cruce). */
export function placeFrog(g, x) {
  const y = Math.max(HIDDEN, stackTop(g.board, x) - 1);
  g.custom.frog = { x: x + 0.5, y, on: { kind: 'ground' }, hop: null, wait: 0.6, land: 0, face: 1, born: 0 };
}
