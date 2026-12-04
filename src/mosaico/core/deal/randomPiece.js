import { pickShape } from './pickShape.js';
import { makePiece } from '../shapes/makePiece.js';

/** Pieza al azar del conjunto, en una orientación al azar; a veces trae una gema (si el nivel las da). */
export function randomPiece(set, rng, gemRate = 0) {
  const p = makePiece(pickShape(set, rng), Math.floor(rng() * 4));
  p.gem = gemRate && rng() < gemRate ? Math.floor(rng() * p.cells.length) : -1;
  return p;
}
