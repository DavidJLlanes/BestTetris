import { getMosaico } from '../store/mosaicoStore.js';

/** Estrellas de todos los niveles, o solo de los niveles from..to. */
export function totalStars(from = 1, to = Infinity) {
  const lv = getMosaico().levels || {};
  return Object.entries(lv).reduce((s, [n, v]) => s + (+n >= from && +n <= to ? v : 0), 0);
}
