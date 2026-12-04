import { deepMax } from './deepMax.js';

/**
 * Mosaico guarda solo marcas y contadores que crecen (récords, estrellas, monedas ganadas y
 * gastadas por separado), así que fusionar es quedarse con el mayor de cada lado.
 */
export const mergeMosaico = (a, b) => deepMax(a || undefined, b || undefined) || null;
