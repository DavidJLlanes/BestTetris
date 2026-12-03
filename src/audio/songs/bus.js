import { audio } from '../context.js';
import { songs } from './state.js';
import { makeDeck } from './deck.js';

/** Crea (una vez) el filtro y los dos platos, colgados del bus de música: respetan su volumen y el silencio. */
export function ensureBus() {
  if (songs.bus || !audio.ctx) return !!songs.bus;
  const ctx = audio.ctx;
  songs.filter = ctx.createBiquadFilter();
  songs.filter.type = 'lowpass';
  songs.filter.frequency.value = 20000;
  songs.filter.Q.value = 0.5;
  songs.shelf = ctx.createBiquadFilter();
  songs.shelf.type = 'lowshelf';
  songs.shelf.frequency.value = 140;
  songs.shelf.gain.value = 0;
  songs.bus = ctx.createGain();
  songs.bus.gain.value = 1.6; // las canciones están normalizadas: compensa el 0,55 del bus de música
  songs.filter.connect(songs.shelf);
  songs.shelf.connect(songs.bus);
  songs.bus.connect(audio.music);
  songs.decks = [makeDeck(ctx, songs.filter), makeDeck(ctx, songs.filter)];
  return true;
}
