import { LEVELS_PER_BARRIO } from '../config/barrios.js';
import { levelOpen } from './levelOpen.js';

/** ¿Se ha llegado ya al barrio b (su primer nivel está abierto)? */
export const barrioOpen = (b) => levelOpen(b * LEVELS_PER_BARRIO + 1);
