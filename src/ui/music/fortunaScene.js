import { app } from '../../app/state.js';
import { ui } from '../../fortuna/flow/state.js';

const SCREENS = new Set(['ov-fortuna', 'ov-fsala', 'ov-fresult', 'ov-fshop', 'ov-fdeck', 'ov-fplays', 'ov-fcollection', 'ov-fhowto', 'ov-fchall', 'ov-fstats']);
const VICTORY_SECS = 38; // lo que dura la canción de victoria; luego vuelve la de la tienda

/**
 * Música de Fortuna fuera de la partida: sala, tienda y resultado comparten la canción relajada
 * (apagada, como desde la sala de al lado); al completar la partida suena la de victoria.
 * Devuelve { scene, mood } o null si la pantalla no es de Fortuna.
 */
export function fortunaScene(topId) {
  const over = app.screen === 'over' && app.game && app.game.hooks.fortuna;
  if (!over && !SCREENS.has(topId)) return null;
  const r = ui.result;
  // al perder, la canción de la ronda se frena un momento (tapeStop) antes de entrar la de la tienda
  if (over && r && !r.won && !app.settings.modeLists.fortuna && Date.now() - r.at < 1200) {
    const { role, mood } = fortunaRound(app.game);
    return { scene: { list: 'fortuna', role, play: true }, mood };
  }
  const victory = r && r.final && r.won && (over || topId === 'ov-fresult') && Date.now() - r.at < VICTORY_SECS * 1000;
  return victory
    ? { scene: { list: 'fortuna', role: 'victoria' }, mood: 'normal' }
    : { scene: { list: 'fortuna', role: 'tienda' }, mood: 'tienda' };
}

/** Lista y ambiente de una ronda de Fortuna: la del guardián suena más dura. */
export const fortunaRound = (game) => (game.hooks.guardian ? { role: 'jefe', mood: 'jefe' } : { role: 'ronda', mood: 'normal' });
