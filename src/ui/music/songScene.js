import { app } from '../../app/state.js';
import { topOverlay } from '../overlays.js';
import { defaultListFor, listForLevel } from '../../config/music/modeLists.js';

const SETTINGS_LIKE = new Set(['ov-settings', 'ov-profile', 'ov-help', 'ov-stats', 'ov-themes', 'ov-music', 'ov-mymusic', 'ov-share']);
const RESULTS_LIKE = new Set(['ov-trophies', 'ov-records', 'ov-jresult']);

/** Lista elegida para un modo (la del jugador o la de serie) y si la eligió él. */
function chosenList(mode) {
  const own = app.settings.modeLists[mode.id];
  return own ? { list: own, own: true } : { list: defaultListFor(mode), own: false };
}

/** Qué debe sonar ahora según la pantalla: { scene, duck }. */
export function songScene() {
  const scr = app.screen;
  if (scr === 'play' || scr === 'countdown' || scr === 'pause') {
    const mode = app.modeDef || { id: app.modeId };
    const { list, own } = chosenList(mode);
    const level = app.game && app.game.rules && app.game.rules.levelUp ? app.game.level : 1;
    return { scene: { list: own ? list : listForLevel(list, level), play: true }, duck: scr === 'pause' };
  }
  if (scr === 'versus' || scr === 'vcount' || scr === 'vpause') {
    return { scene: { list: chosenList({ id: 'versus' }).list, play: true }, duck: scr === 'vpause' };
  }
  if (scr === 'over' || scr === 'vover') return { scene: { list: 'menu', role: 'results' }, duck: false };
  const top = topOverlay();
  const id = top && top.id;
  const role = SETTINGS_LIKE.has(id) ? 'settings' : RESULTS_LIKE.has(id) ? 'results' : 'home';
  return { scene: { list: 'menu', role }, duck: false };
}
