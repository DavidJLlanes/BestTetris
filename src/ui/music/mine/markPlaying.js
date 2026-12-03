import { currentSong } from '../../../audio/songs/index.js';

/** Resalta el hueco que está sonando sin volver a pintar. */
export function markPlaying(box) {
  const now = currentSong();
  box.querySelectorAll('.mm-slot').forEach((r) => r.classList.toggle('is-now', !!now && r.dataset.id === now.id));
}
