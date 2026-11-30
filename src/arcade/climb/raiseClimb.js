import { raiseWith } from '../shared/raiseWith.js';
import { shiftHero } from './shiftHero.js';

/** Sube n filas de roca y el héroe sube encima de ellas. */
export const raiseClimb = (g, n = 1) => raiseWith(g, n, (dy) => shiftHero(g, (y) => y + dy));
