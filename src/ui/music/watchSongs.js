import { app } from '../../app/state.js';
import { useSongs, songsOn, audioReady } from '../../audio/index.js';
import { setSongScene, stopSongs, setSongMood } from '../../audio/songs/index.js';
import { songScene } from './songScene.js';

/**
 * Pone la canción que toca en cada pantalla: menú, ajustes, trofeos y resultados, y en partida la
 * lista del modo (que sube de intensidad con el nivel). Calla al dejar la pestaña. Se comprueba
 * cada poco y al cambiar de pestaña; el audio solo existe tras el primer gesto.
 */
export function watchSongs() {
  const tick = () => {
    const s = app.settings;
    useSongs(s.musicSource !== 'live');
    if (!songsOn() || !audioReady()) return;
    if (document.hidden) { stopSongs(); return; }
    const { scene, duck, mood } = songScene();
    setSongMood(mood || 'normal');
    setSongScene(scene, { lock: s.songLock, duck });
  };
  setInterval(tick, 400);
  document.addEventListener('visibilitychange', tick);
}
