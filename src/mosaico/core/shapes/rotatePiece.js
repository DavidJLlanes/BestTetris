import { makePiece } from './makePiece.js';

/** La misma pieza un cuarto de vuelta más girada (el cuadrado se queda igual). */
export const rotatePiece = (p) => ({ ...makePiece(p.shape, p.rot + 1), gem: p.gem });
