import { listById } from '../../config/music/lists.js';

/** Ruta del archivo de una canción, relativa a la página. */
export const songUrl = (track) => `music/${listById(track.list).folder}/${track.file}`;
