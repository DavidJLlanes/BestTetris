import { audio } from '../context.js';
import { songs } from './state.js';

/**
 * Ambientes de la música: «tienda» la apaga como oída desde la sala de al lado, «jefe» sube los
 * graves y aprieta un poco el tempo. La pausa (duck) manda sobre el ambiente.
 */
export const MOODS = {
  normal: { lp: 20000, shelf: 0, rate: 1 },
  tienda: { lp: 1800, shelf: 2, rate: 1 },
  jefe: { lp: 20000, shelf: 6, rate: 1.04 },
};

const mood = () => MOODS[songs.mood] || MOODS.normal;

/** Lleva filtro, graves y velocidad a lo que piden la pausa y el ambiente. */
export function applyTone(secs = 0.5) {
  if (!songs.filter) return;
  const m = mood(), t = audio.ctx.currentTime;
  songs.filter.frequency.setTargetAtTime(songs.ducked ? 650 : m.lp, t, secs / 2);
  songs.shelf.gain.setTargetAtTime(m.shelf, t, secs / 2);
  const d = songs.decks[songs.active];
  if (d && d.track) setRate(d.el, m.rate);
}

/** Velocidad de un plato sin cambiar el tono. */
export function setRate(el, rate) {
  el.preservesPitch = true;
  el.defaultPlaybackRate = rate;
  el.playbackRate = rate;
}

export const moodRate = () => mood().rate;

export function setSongMood(name) {
  if (songs.mood === name) return;
  songs.mood = name;
  applyTone(0.9);
}
