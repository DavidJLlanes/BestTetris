import { app } from '../../app/state.js';
import { showOverlay } from '../../ui/overlays.js';
import { emit } from '../../app/bus.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { starsFor } from '../core/level/starsFor.js';
import { saveLevel } from '../progress/saveLevel.js';
import { renderOver } from '../ui/renderOver.js';
import { playStars } from '../ui/over/playStars.js';
import { mz } from './state.js';

/** Fin de la partida: guarda récord, estrellas y contadores, y enseña el resultado. */
export function finishMosaico() {
  const g = mz.game, data = getMosaico();
  const s = data.stats;
  s.games = (s.games || 0) + 1; s.lines = (s.lines || 0) + g.lines; s.pieces = (s.pieces || 0) + g.placed;
  s.perfects = (s.perfects || 0) + g.perfects; s.bestCombo = Math.max(s.bestCombo || 0, g.bestCombo);
  let info;
  if (mz.kind === 'level') {
    const stars = starsFor(g), prevBest = (data.levelBest || {})[mz.levelN] || 0;
    const before = saveLevel(mz.levelN, stars, g.score);
    info = { level: mz.level, stars, before, prevBest };
  } else {
    const prev = data.best.free || 0;
    data.best.free = Math.max(prev, g.score);
    saveMosaico();
    info = { prevBest: prev };
  }
  app.screen = 'mover';
  renderOver(g, info);
  showOverlay('ov-mover');
  if (info.level && info.stars) playStars(info.stars);
  emit('mosaicoEnd', { game: g, kind: mz.kind, ...info });
}
