/**
 * Estado del reproductor de canciones. Dos «platos» (decks) para encadenar canciones con un
 * fundido cruzado, sin silencios. Solo se descarga la canción que suena (y la siguiente cuando empieza).
 */
export const songs = {
  bus: null,        // filtro + volumen comunes, conectados al bus de música
  filter: null,
  decks: [],        // [{ el, gain, track }]
  active: 0,        // plato que suena
  track: null,      // canción actual
  list: null,       // lista que toca ahora
  history: [],      // ids ya sonados, para «anterior»
  wanted: false,    // la escena pide música
  ducked: false,    // pausa: más baja y apagada
  startedAt: 0,     // currentTime del contexto cuando empezó (para el pulso)
};

/** Fundido cruzado entre canciones, en segundos. */
export const CROSSFADE = 2.5;
