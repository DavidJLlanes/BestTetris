import { app } from '../../app/state.js';
import { topOverlay } from '../overlays.js';
import { defaultListFor, listForLevel } from '../../config/music/modeLists.js';
import { fortunaScene, fortunaRound } from './fortunaScene.js';
import { mosaicoScene, mosaicoPlay } from './mosaicoScene.js';

const SETTINGS_LIKE = new Set(['ov-settings', 'ov-profile', 'ov-help', 'ov-stats', 'ov-themes', 'ov-music', 'ov-mymusic', 'ov-share']);
const RESULTS_LIKE = new Set(['ov-trophies', 'ov-records', 'ov-jresult']);

/** Lista elegida para un modo (la del jugador o la de serie) y si la eligió él. */
function chosenList(mode) {
  const own = app.settings.modeLists[mode.id];
  return own ? { list: own, own: true } : { list: defaultListFor(mode), own: false };
}

/** Partida: la lista del modo (sube con el nivel); en Fortuna, su canción de ronda o de guardián. */
function playScene(scr) {
  const mode = app.modeDef || { id: app.modeId };
  const { list, own } = chosenList(mode);
  const duck = scr === 'pause';
  const game = app.game;
  if (game && game.hooks.fortuna && !own) {
    const { role, mood } = fortunaRound(game);
    return { scene: { list: 'fortuna', role, play: true }, duck, mood };
  }
  const level = game && game.rules && game.rules.levelUp ? game.level : 1;
  return { scene: { list: own ? list : listForLevel(list, level), play: true }, duck };
}

/** Qué debe sonar ahora según la pantalla: { scene, duck, mood? }. */
export function songScene() {
  const scr = app.screen;
  if (scr === 'play' || scr === 'countdown' || scr === 'pause') return playScene(scr);
  if (scr === 'mosaico' || scr === 'mpause') {
    const { list, own } = chosenList({ id: 'mosaico' }), duck = scr === 'mpause';
    if (own) return { scene: { list, play: true }, duck };
    const { role, mood } = mosaicoPlay();
    return { scene: { list: 'mosaico', role, play: true }, duck, mood };
  }
  if (scr === 'versus' || scr === 'vcount' || scr === 'vpause') {
    return { scene: { list: chosenList({ id: 'versus' }).list, play: true }, duck: scr === 'vpause' };
  }
  const top = topOverlay();
  const id = top && top.id;
  const own = fortunaScene(id) || mosaicoScene(id); // modos con música propia fuera de la partida
  if (own) return { ...own, duck: false };
  if (scr === 'over' || scr === 'vover') return { scene: { list: 'menu', role: 'results' }, duck: false };
  const role = SETTINGS_LIKE.has(id) ? 'settings' : RESULTS_LIKE.has(id) ? 'results' : 'home';
  return { scene: { list: 'menu', role }, duck: false };
}
