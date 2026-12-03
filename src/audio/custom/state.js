/**
 * Canciones propias cargadas: por hueco (id de la canción original que sustituyen), sus datos
 * de análisis y la dirección local del archivo para el reproductor.
 */
export const custom = {
  byId: new Map(),   // id → { id, name, size, start, end, gain, bpm, beat, duration, url }
  ready: false,      // ya se leyó la base de datos
};
