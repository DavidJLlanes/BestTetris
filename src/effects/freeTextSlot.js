import { fx } from './state.js';

const GAP = 2.2; // alto de un rótulo con su subtítulo, en celdas
const FADING = 1.0; // un rótulo que ya se va (segundos vividos) no estorba

/**
 * Altura libre para un rótulo nuevo: si otro sigue a la vista a esa altura (p. ej. el nombre de
 * la escena y «SENCILLA» a la vez, o «¡BUM!» y la línea que limpia la bomba), baja un hueco
 * en vez de pintarse encima. Como mucho tres huecos para no salirse del tablero.
 */
export function freeTextSlot(offset) {
  const busy = fx.texts.filter((t) => t.t < FADING).map((t) => t.offset);
  let o = offset;
  for (let i = 0; i < 3 && busy.some((b) => Math.abs(b - o) < GAP); i++) o += GAP;
  return o;
}
