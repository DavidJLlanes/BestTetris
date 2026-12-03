import { songs, CROSSFADE } from './state.js';

/**
 * Un plato: un <audio> que va por Web Audio con su propio volumen para los fundidos. Cuando a la
 * canción que suena le quedan los segundos del fundido, entra la siguiente (sin silencio entre medias).
 */
export function makeDeck(ctx, out) {
  const el = new Audio();
  el.preload = 'auto';
  el.setAttribute('playsinline', '');
  el.setAttribute('x-webkit-airplay', 'deny');
  const gain = ctx.createGain();
  gain.gain.value = 0;
  ctx.createMediaElementSource(el).connect(gain);
  gain.connect(out);
  const deck = { el, gain, track: null };
  const near = () => {
    if (!deck.track || songs.decks[songs.active] !== deck || !el.duration) return;
    const end = Math.min(el.duration, deck.track.end || Infinity); // las propias acaban antes de su silencio final
    if (end - el.currentTime <= CROSSFADE + 0.3 && songs.onNearEnd) songs.onNearEnd();
  };
  el.addEventListener('timeupdate', near);
  el.addEventListener('ended', near);
  return deck;
}
