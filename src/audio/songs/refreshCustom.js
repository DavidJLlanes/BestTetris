import { songs } from './state.js';
import { trackById } from './available.js';
import { playTrack } from './playTrack.js';
import { emitSongChange } from './listeners.js';

/**
 * Si el jugador cambia o quita la canción que está sonando, entra al momento la nueva versión del
 * hueco (la suya o la original) con un fundido corto, en vez de seguir con un archivo que ya no existe.
 */
export function refreshCustom() {
  const t = songs.track;
  if (!t) return;
  const fresh = trackById(t.id);
  if (!fresh || fresh.localUrl === t.localUrl) return;
  const d = songs.decks[songs.active];
  if (d && d.track && !d.el.paused) playTrack(fresh, { fade: 1.2 });
  else { songs.track = null; if (d) { d.track = null; d.el.removeAttribute('src'); d.el.load(); } emitSongChange(); }
}
