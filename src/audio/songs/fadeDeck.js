import { audio } from '../context.js';

/** Lleva el volumen de un plato a `to` en `secs` segundos, sin saltos. */
export function fadeDeck(deck, to, secs) {
  const g = deck.gain.gain, t = audio.ctx.currentTime;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(to, t + Math.max(0.02, secs));
}
