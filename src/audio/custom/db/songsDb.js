import { run } from './run.js';

/** Canciones propias guardadas: { id (hueco), blob, name, size, start, end, gain, bpm, beat, duration }. */
export const dbAllSongs = () => run('readonly', (s) => s.getAll());
export const dbPutSong = (rec) => run('readwrite', (s) => s.put(rec));
export const dbDeleteSong = (id) => run('readwrite', (s) => s.delete(id));
export const dbClearSongs = () => run('readwrite', (s) => s.clear());
