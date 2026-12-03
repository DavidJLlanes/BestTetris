import { audio } from '../context.js';
import { songs, CROSSFADE } from './state.js';
import { ensureBus } from './bus.js';
import { fadeDeck } from './fadeDeck.js';
import { emitSongChange } from './listeners.js';
import { songUrl } from './songUrl.js';
import { setRate, moodRate } from './tone.js';

/**
 * Pone una canción en el plato libre y la cruza con la que suena. La anterior se apaga y se
 * descarga (src vacío) al terminar el fundido, así solo hay una canción en memoria.
 */
export function playTrack(track, { fade = CROSSFADE } = {}) {
  if (!track || !ensureBus()) return;
  const prev = songs.decks[songs.active];
  const next = songs.decks[1 - songs.active];
  songs.active = 1 - songs.active;
  if (songs.track && songs.track.id !== track.id) songs.history = [...songs.history, songs.track.id].slice(-30);
  songs.track = track;
  next.track = track;
  next.el.src = songUrl(track);
  setRate(next.el, moodRate()); // el ambiente «jefe» va algo más rápido
  next.el.currentTime = track.start || 0; // las propias empiezan donde acaba su silencio inicial
  next.gain.gain.value = 0;
  next.el.play().catch(() => {});
  fadeDeck(next, track.gain || 1, fade * 0.6); // las propias, con el volumen igualado al de las originales
  if (prev.track) {
    fadeDeck(prev, 0, fade);
    const old = prev.el;
    setTimeout(() => { if (songs.decks[songs.active].el !== old) { old.pause(); old.removeAttribute('src'); old.load(); } }, fade * 1000 + 200);
    prev.track = null;
  }
  songs.startedAt = audio.ctx.currentTime;
  emitSongChange();
}
