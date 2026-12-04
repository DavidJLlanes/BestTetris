import { cleanCount } from './cleanCount.js';

/**
 * Tabla { clave: número } con solo las claves que acepta `keyOk` y números enteros de 0 a max.
 * Los ceros se quitan (no aportan nada y así no se cuelan claves raras).
 */
export function cleanTable(t, keyOk, max = 1e9) {
  if (!t || typeof t !== 'object' || Array.isArray(t)) return {};
  const out = {};
  for (const [k, v] of Object.entries(t)) {
    const n = cleanCount(v, max);
    if (n > 0 && keyOk(k)) out[k] = n;
  }
  return out;
}
