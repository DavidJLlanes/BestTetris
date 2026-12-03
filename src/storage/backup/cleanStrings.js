/**
 * Copia de los datos sin los signos < y > en ningún texto. Una copia que llega de fuera
 * (archivo importado o cuenta) nunca puede colar HTML en la interfaz, aunque alguna pantalla
 * pinte un récord o un nombre con innerHTML.
 */
export function cleanStrings(value) {
  if (typeof value === 'string') return value.replace(/[<>]/g, '');
  if (Array.isArray(value)) return value.map(cleanStrings);
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) out[cleanStrings(k)] = cleanStrings(v);
    return out;
  }
  return value;
}
