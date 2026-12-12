/**
 * Fusiona contadores: números → el mayor; marcas sí/no → sí si cualquiera de los dos lo hizo
 * (un tutorial visto en otro dispositivo no se «desve»); objetos → clave a clave; un hueco vacío
 * (null) → lo del otro lado; lo demás → el de a. Nunca se pierde lo jugado en ningún dispositivo.
 */
export function deepMax(a, b) {
  if (a === undefined || a === null) return b === undefined ? a : b;
  if (b === undefined || b === null) return a;
  if (typeof a === 'number' && typeof b === 'number') return Math.max(a, b);
  if (typeof a === 'boolean' && typeof b === 'boolean') return a || b;
  if (a && b && typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    const out = {};
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) out[k] = deepMax(a[k], b[k]);
    return out;
  }
  return a;
}
