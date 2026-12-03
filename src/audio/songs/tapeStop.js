import { songs } from './state.js';
import { fadeDeck } from './fadeDeck.js';

/** Al perder: la canción se frena como una cinta que se para (baja tono y velocidad) y se apaga. */
export function tapeStop(secs = 0.9) {
  const d = songs.decks[songs.active];
  if (!d || !d.track || d.el.paused) return;
  const el = d.el, from = el.playbackRate, t0 = performance.now();
  el.preservesPitch = false;
  fadeDeck(d, 0.25, secs);
  const step = () => {
    const k = Math.min(1, (performance.now() - t0) / (secs * 1000));
    el.playbackRate = Math.max(0.35, from * (1 - 0.65 * k * k));
    if (k < 1) requestAnimationFrame(step); // sigue aunque ya entre la siguiente canción por encima
  };
  requestAnimationFrame(step);
}
