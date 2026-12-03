/** Frecuencia a la que se analiza: suficiente para volumen, silencios y ritmo, y gasta la mitad de memoria. */
export const ANALYSIS_RATE = 22050;

/** Decodifica el archivo entero. Si no es audio válido, falla (así se rechazan archivos rotos). */
export async function decode(arrayBuffer) {
  const Off = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
  if (!Off) throw new Error('Este navegador no puede analizar audio');
  const ctx = new Off(1, 1, ANALYSIS_RATE);
  return new Promise((resolve, reject) => {
    const p = ctx.decodeAudioData(arrayBuffer, resolve, () => reject(new Error('No es un archivo de audio que se pueda reproducir')));
    if (p && p.then) p.then(resolve, () => reject(new Error('No es un archivo de audio que se pueda reproducir')));
  });
}
