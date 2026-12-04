import { deepMax } from './deepMax.js';
import { mosaicoDaily } from './mosaicoDaily.js';

/**
 * Mosaico guarda casi solo marcas y contadores que crecen (récords, estrellas, monedas ganadas y
 * gastadas por separado), así que fusionar es quedarse con el mayor de cada lado. El reto del día
 * (fecha, racha y nivel fijado) va aparte: ver mosaicoDaily.
 */
const ok = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

export function mergeMosaico(a, b) {
  if (!ok(a) || !ok(b)) return ok(a) ? a : ok(b) ? b : null;
  return mosaicoDaily(a, b, deepMax(a, b));
}
