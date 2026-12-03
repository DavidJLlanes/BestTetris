import { TRACKS } from '../../config/music/tracks/index.js';
import { getUnlocked } from '../../storage/achievements.js';

/** ¿Está abierta? Las especiales se abren con su logro. */
export const isTrackOpen = (t) => !t.unlock || !!getUnlocked()[t.unlock];

/** Canciones abiertas de una lista (y de un papel, en la de menús). */
export function poolFor({ list, role = null }) {
  return TRACKS.filter((t) => t.list === list && (!role || t.role === role) && isTrackOpen(t));
}

export const trackById = (id) => TRACKS.find((t) => t.id === id) || null;
