import { pickShape } from './pickShape.js';
import { makePiece } from '../shapes/makePiece.js';

/** Pieza al azar del conjunto, en una orientación al azar. */
export const randomPiece = (set, rng) => makePiece(pickShape(set, rng), Math.floor(rng() * 4));
