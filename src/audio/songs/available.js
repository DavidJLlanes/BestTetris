import { TRACKS } from '../../config/music/tracks/index.js';
import { getUnlocked } from '../../storage/achievements.js';
import { customTrack } from '../custom/customTrack.js';

/** ¿Está abierta? Las especiales se abren con su logro (las propias, siempre). */
export const isTrackOpen = (t) => t.custom || !t.unlock || !!getUnlocked()[t.unlock];

/** Lo que suena en cada hueco: la original o la que subió el jugador. */
export const allTracks = () => TRACKS.map(customTrack);

/** Canciones abiertas de una lista (y de un papel, en la de menús). */
export function poolFor({ list, role = null }) {
  return allTracks().filter((t) => t.list === list && (role ? t.role === role : !t.solo) && isTrackOpen(t));
}

export const trackById = (id) => { const t = TRACKS.find((x) => x.id === id); return t ? customTrack(t) : null; };
