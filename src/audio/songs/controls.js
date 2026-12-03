import { songs } from './state.js';
import { playTrack } from './playTrack.js';
import { advanceSong, resumeSongs } from './scene.js';
import { trackById } from './available.js';
import { emitSongChange } from './listeners.js';

/** Botones del reproductor. */
export function songNext() { songs.userPaused = false; advanceSong({ manual: true }); }

export function songPrev() {
  const id = songs.history.pop();
  const t = id && trackById(id);
  songs.userPaused = false;
  if (t) { const h = songs.history; playTrack(t, { fade: 0.6 }); songs.history = h; songs.picked = true; }
  else { const d = songs.decks[songs.active]; if (d && d.track) d.el.currentTime = 0; }
}

export function songToggle() {
  const d = songs.decks[songs.active];
  if (!d || !d.track) { songs.userPaused = false; advanceSong(); return; }
  songs.userPaused = !d.el.paused;
  if (songs.userPaused) { d.el.pause(); emitSongChange(); } else resumeSongs();
}

/** Toca ya una canción elegida en la lista. */
export function playSongById(id) {
  const t = trackById(id);
  if (!t) return;
  songs.userPaused = false;
  playTrack(t, { fade: 0.8 });
  songs.picked = true;
}

export const songPlaying = () => { const d = songs.decks[songs.active]; return !!(d && d.track && !d.el.paused); };
export const currentSong = () => songs.track;
