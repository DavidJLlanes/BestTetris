import { pushOverlay } from '../../ui/overlays.js';
import { getRun, saveFortuna } from '../run/fortunaStore.js';
import { rollPack } from '../shop/rollPack.js';
import { unlockedTalismans } from '../unlock/unlockedTalismans.js';
import { ui } from './state.js';

/**
 * Abre un sobre (comprado o regalado por saltar una ronda). Queda apuntado en la partida hasta
 * que eliges, así no se pierde si cierras la app a medias.
 */
export function openPack(kind, from = 'shop') {
  const run = getRun();
  if (!run) return;
  run.pack = run.pack && run.pack.kind === kind ? run.pack : { kind, from, cards: rollPack(run, kind, unlockedTalismans()) };
  ui.pack = run.pack;
  saveFortuna();
  pushOverlay('ov-fpack');
}
