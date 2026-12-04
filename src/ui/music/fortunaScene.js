import { app } from '../../app/state.js';
import { ui } from '../../fortuna/flow/state.js';
import { GUARDIANS } from '../../fortuna/config/guardians.js';

const SCREENS = new Set(['ov-fortuna', 'ov-fsala', 'ov-fresult', 'ov-fshop', 'ov-fdeck', 'ov-fplays', 'ov-fcollection', 'ov-fhowto', 'ov-fchall', 'ov-fstats', 'ov-fpack']);
const VICTORY_SECS = 38;
const HIGH_SALA = 6; // desde aquí las rondas suenan con las canciones de salas altas // lo que dura la canción de victoria; luego vuelve la de la tienda

/**
 * Música de Fortuna fuera de la partida: sala, tienda y resultado comparten la canción relajada
 * (apagada, como desde la sala de al lado); al completar la partida suena la de victoria.
 * Devuelve { scene, mood } o null si la pantalla no es de Fortuna.
 */
export function fortunaScene(topId) {
  const over = app.screen === 'over' && app.game && app.game.hooks.fortuna;
  if (topId === 'ov-fevent') return { scene: { list: 'fortuna', role: 'encrucijada' }, mood: 'normal' };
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

/** Lista y ambiente de una ronda de Fortuna: el guardián suena más duro, el gran guardián aún más y las salas altas aprietan. */
export function fortunaRound(game) {
  const c = game.custom || {}, g = c.guardian && GUARDIANS[c.guardian];
  if (g && g.grand) return { role: 'gran', mood: 'jefe' };
  if (game.hooks.guardian) return { role: 'jefe', mood: 'jefe' };
  return c.run && c.run.sala >= HIGH_SALA ? { role: 'alta', mood: 'normal' } : { role: 'ronda', mood: 'normal' };
}
