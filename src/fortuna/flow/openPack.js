import { pushOverlay } from '../../ui/overlays.js';
import { getRun, saveFortuna } from '../run/fortunaStore.js';
import { rollPack } from '../shop/rollPack.js';
import { unlockedTalismans } from '../unlock/unlockedTalismans.js';
import { ui } from './state.js';

/**
 * Abre un sobre (comprado o regalado por saltar una ronda). Queda apuntado en la partida hasta
 * que eliges, así no se pierde si cierras la app a medias. fresh: uno recién pagado trae cartas nuevas
 * (no las de otro sobre que se dejó sin elegir).
 */
export function openPack(kind, from = 'shop', { fresh = false } = {}) {
  const run = getRun();
  if (!run) return;
  run.pack = !fresh && run.pack && run.pack.kind === kind ? run.pack : { kind, from, cards: rollPack(run, kind, unlockedTalismans()) };
  ui.pack = run.pack;
  saveFortuna();
  pushOverlay('ov-fpack');
}
