import { formatMult } from './formatMult.js';

/**
 * Suma un efecto ({ pts, mult, x, coins }) a la cuenta en curso y devuelve su texto, por ejemplo
 * «+4 mult» o «×1,5». El orden importa: primero puntos y mult, luego el ×.
 */
export function applyEffect(acc, e) {
  const parts = [];
  if (e.pts) { acc.pts += e.pts; parts.push(`+${e.pts} puntos`); }
  if (e.mult) { acc.mult += e.mult; parts.push(`+${formatMult(e.mult)} mult`); }
  if (e.x && e.x !== 1) { acc.mult *= e.x; parts.push(`×${formatMult(e.x)}`); }
  if (e.coins) { acc.coins += e.coins; parts.push(`+${e.coins} ${e.coins === 1 ? 'moneda' : 'monedas'}`); }
  return parts.join(' · ');
}
