import { PIECE_TYPES } from '../../config/pieces.js';
import { MODS } from '../../config/mods.js';
import { SELLOS } from '../../config/sellos.js';

/** Cartas de la bolsa guardada: solo piezas que existen, con mejora y sello conocidos. */
export function cleanDeck(list) {
  if (!Array.isArray(list)) return [];
  return list.filter((c) => c && PIECE_TYPES.includes(c.t) && Number.isFinite(c.u)).map((c) => {
    const out = { u: c.u, t: c.t, mod: typeof c.mod === 'string' && Object.hasOwn(MODS, c.mod) ? c.mod : null };
    if (typeof c.seal === 'string' && Object.hasOwn(SELLOS, c.seal)) out.seal = c.seal;
    return out;
  });
}
