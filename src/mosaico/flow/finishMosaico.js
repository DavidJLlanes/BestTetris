import { app } from '../../app/state.js';
import { showOverlay } from '../../ui/overlays.js';
import { emit } from '../../app/bus.js';
import { playSfx } from '../../audio/index.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { starsFor } from '../core/level/starsFor.js';
import { saveLevel } from '../progress/saveLevel.js';
import { renderOver } from '../ui/renderOver.js';
import { playStars } from '../ui/over/playStars.js';
import { coinMult } from '../progress/coinMult.js';
import { SHAPES_BY_BARRIO } from '../config/shapes.js';
import { FREE_BASE } from '../progress/freeSet.js';
import { levelCoins } from '../progress/levelCoins.js';
import { freeCoins } from '../progress/freeCoins.js';
import { grantBoosts } from '../progress/grantBoosts.js';
import { earnCoins } from '../store/earnCoins.js';
import { mz } from './state.js';

/** Fin de la partida: guarda récord, estrellas, monedas y contadores, abre potenciadores y enseña el resultado. */
export function finishMosaico() {
  const g = mz.game, data = getMosaico();
  const s = data.stats;
  s.games = (s.games || 0) + 1; s.lines = (s.lines || 0) + g.lines; s.pieces = (s.pieces || 0) + g.placed;
  s.perfects = (s.perfects || 0) + g.perfects; s.bestCombo = Math.max(s.bestCombo || 0, g.bestCombo);
  let info;
  if (mz.kind === 'level') {
    const stars = starsFor(g), prevBest = (data.levelBest || {})[mz.levelN] || 0;
    const before = saveLevel(mz.levelN, stars, g.score);
    const shapes = mz.level.boss && stars && !before && mz.level.barrio + 1 >= FREE_BASE ? SHAPES_BY_BARRIO[mz.level.barrio + 1] || [] : [];
    info = { level: mz.level, stars, before, prevBest, shapes, coins: levelCoins(mz.level, stars, before) };
  } else {
    const prev = data.best.free || 0;
    data.best.free = Math.max(prev, g.score);
    saveMosaico();
    info = { prevBest: prev, coins: freeCoins(g.score) };
  }
  info.coins = Math.round(info.coins * coinMult()); // los barrios que brillan enteros dan más
  earnCoins(info.coins);
  info.fresh = grantBoosts();
  app.screen = 'mover';
  renderOver(g, info);
  showOverlay('ov-mover');
  if (info.level && info.stars) playStars(info.stars);
  if (info.coins) playSfx('mCoin');
  emit('mosaicoEnd', { game: g, kind: mz.kind, ...info });
}
