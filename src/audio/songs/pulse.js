import { songs } from './state.js';

/** Golpe del pulso de la canción 0..1 (1 justo en cada tiempo), con su tempo y su primer tiempo. */
export function songPulse() {
  const d = songs.decks[songs.active];
  if (!d || !d.track || d.el.paused || !d.track.bpm) return 0;
  const beats = (d.el.currentTime - (d.track.beat || 0)) * d.track.bpm / 60;
  if (beats < 0) return 0;
  return (1 - (beats % 1)) ** 4;
}
