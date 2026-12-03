import { songs } from './state.js';
import { pickNext } from './pickNext.js';
import { poolFor } from './available.js';
import { playTrack } from './playTrack.js';
import { setDucked } from './duck.js';
import { emitSongChange } from './listeners.js';

const now = { scene: null, lock: null };
const keyOf = (s) => s && `${s.list}:${s.role || ''}:${s.play ? 1 : 0}`;

/**
 * Qué debe sonar: { list, role?, play? } o null para callar. Si la lista no cambia sigue la
 * misma canción (pasar del menú a ajustes no corta nada que ya encaje).
 */
export function setSongScene(scene, { lock = null, duck = false } = {}) {
  setDucked(duck);
  const sameScene = keyOf(scene) === keyOf(now.scene);
  // fijar o soltar una canción no corta la que suena, salvo que haya que poner la fijada
  const lockOnly = sameScene && lock !== now.lock && !(scene && scene.play && lock && (!songs.track || songs.track.id !== lock));
  const changed = !sameScene || (lock !== now.lock && !lockOnly);
  now.scene = scene; now.lock = lock;
  songs.wanted = !!scene;
  if (!scene) { stopSongs(); return; }
  if (!changed && songs.track) { resumeSongs(); return; }
  if (songs.track && songs.picked && !scene.play) { now.scene = scene; return; } // el jugador eligió una a mano en el menú
  songs.picked = false;
  playTrack(pickNext(scene, lock));
}

/**
 * Avanza a la siguiente canción de la escena actual (fin de canción o botón «siguiente»). Con el
 * botón, si la pantalla solo tiene una canción (ajustes, resultados), pasa por toda su lista.
 */
export function advanceSong({ manual = false } = {}) {
  if (!now.scene) return;
  songs.picked = false;
  const wide = manual && now.scene.role && poolFor(now.scene).length < 2;
  playTrack(pickNext(wide ? { list: now.scene.list } : now.scene, manual ? null : now.lock));
  if (wide) songs.picked = true;
}

export function stopSongs() {
  songs.decks.forEach((d) => d.el.pause());
  emitSongChange();
}

export function resumeSongs() {
  if (songs.userPaused || document.hidden) return;
  const d = songs.decks[songs.active];
  if (d && d.track && d.el.paused) { d.el.play().catch(() => {}); emitSongChange(); }
}

export const currentScene = () => now.scene;
