import { app } from '../../app/state.js';
import { mz } from '../../mosaico/flow/state.js';

const SCREENS = new Set(['ov-mosaico', 'ov-mlevel', 'ov-mshop', 'ov-mcity', 'ov-malbum', 'ov-mhowto']);
const VICTORY_SECS = 38; // lo que dura la canción de victoria; luego vuelve la de la ciudad
const HIGH_BARRIO = 6;   // desde el barrio 7 los niveles suenan con las canciones más intensas

/** Canción de una partida de Mosaico: libre, nivel normal, barrios altos o jefe de barrio. */
export function mosaicoPlay() {
  const L = mz.kind === 'level' ? mz.level : null;
  if (mz.kind === 'free') return { role: 'libre', mood: 'normal' };
  if (L && L.boss) return { role: 'jefe', mood: 'jefe' };
  return { role: L && L.barrio >= HIGH_BARRIO ? 'alto' : 'nivel', mood: 'normal' };
}

/**
 * Música de Mosaico fuera del tablero: la ciudad, la ficha del nivel, la tienda y el álbum comparten
 * la canción tranquila; tras ganar un nivel suena la de victoria. Devuelve { scene, mood } o null.
 */
export function mosaicoScene(topId) {
  const over = app.screen === 'mover';
  if (!over && !SCREENS.has(topId)) return null;
  const won = over && mz.game && mz.game.won && Date.now() - mz.endAt < VICTORY_SECS * 1000;
  return { scene: { list: 'mosaico', role: won ? 'victoria' : 'ciudad' }, mood: 'normal' };
}
