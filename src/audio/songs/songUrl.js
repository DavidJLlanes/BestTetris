import { listById } from '../../config/music/lists.js';

/** Ruta del archivo de una canción: la del servidor o, si es propia, la dirección local del dispositivo. */
export const songUrl = (track) => track.localUrl || `music/${listById(track.list).folder}/${track.file}`;
