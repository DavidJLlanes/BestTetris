import { songs } from './state.js';
import { poolFor, trackById, isTrackOpen } from './available.js';
import { drawFrom } from './bag.js';

/** Siguiente canción de una escena: la fijada por el jugador (solo en partida) o la siguiente de la bolsa. */
export function pickNext(scene, lockId) {
  if (scene.play && lockId) {
    const t = trackById(lockId);
    if (t && isTrackOpen(t)) return t;
  }
  const key = `${scene.list}:${scene.role || ''}`;
  return drawFrom(key, poolFor(scene), songs.track && songs.track.id);
}
