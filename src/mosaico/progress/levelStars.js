import { getMosaico } from '../store/mosaicoStore.js';

/** Estrellas conseguidas en el nivel n (0 si no se ha superado). */
export const levelStars = (n) => (getMosaico().levels || {})[n] || 0;
