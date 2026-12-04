import { app } from '../../app/state.js';
import { showOverlay } from '../../ui/overlays.js';
import { emit } from '../../app/bus.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { renderOver } from '../ui/renderOver.js';
import { mz } from './state.js';

/** Fin de la partida: guarda récord y contadores y enseña el resultado. */
export function finishMosaico() {
  const g = mz.game, data = getMosaico();
  const prev = data.best[mz.kind] || 0;
  data.best[mz.kind] = Math.max(prev, g.score);
  const s = data.stats;
  s.games = (s.games || 0) + 1; s.lines = (s.lines || 0) + g.lines; s.pieces = (s.pieces || 0) + g.placed;
  s.perfects = (s.perfects || 0) + g.perfects; s.bestCombo = Math.max(s.bestCombo || 0, g.bestCombo);
  saveMosaico();
  app.screen = 'mover';
  renderOver(g, prev);
  showOverlay('ov-mover');
  emit('mosaicoEnd', { game: g, kind: mz.kind, record: g.score > prev });
}
