import { getMeta } from '../run/fortunaStore.js';
import { masteryLevel } from './masteryLevel.js';

/** Estrellas de maestría de un talismán según tus marcas (0 si no se pueden leer). */
export function starsOf(id) {
  try { return masteryLevel((getMeta().mastery || {})[id]); } catch { return 0; }
}
