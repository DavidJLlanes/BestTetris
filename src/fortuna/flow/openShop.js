import { pushOverlay } from '../../ui/overlays.js';
import { getRun, saveFortuna } from '../run/fortunaStore.js';
import { openStock } from '../shop/rollShop.js';
import { unlockedTalismans } from '../unlock/unlockedTalismans.js';
import { openPack } from './openPack.js';

/** Abre la tienda entre rondas (la llena la primera vez). */
export function openShop() {
  const run = getRun();
  if (!run) return;
  run.phase = 'shop';
  openStock(run, unlockedTalismans());
  saveFortuna();
  pushOverlay('ov-fshop');
  if (run.pack) openPack(run.pack.kind, run.pack.from); // un sobre abierto sin elegir
}
