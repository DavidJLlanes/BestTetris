import { $ } from '../../../util/dom.js';
import { goMenu } from '../../../app/goMenu.js';
import { onOpen } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { getRun, saveFortuna } from '../../run/fortunaStore.js';
import { goEndless } from '../../run/nextRound.js';
import { openShop } from '../../flow/openShop.js';
import { openFortuna } from '../../flow/openFortuna.js';
import { ui } from '../../flow/state.js';

/** Botones del final de ronda; al abrirse suenan las monedas una a una. */
export function bindResult() {
  onOpen('ov-fresult', () => {
    const r = ui.result;
    if (!r) return;
    const n = r.won && !r.final ? r.reward.rows.length + 1 : 0;
    for (let i = 0; i < n; i++) setTimeout(() => playSfx('jReward', { i }), 300 + i * 220);
  });
  $('fr-next').addEventListener('click', () => {
    const r = ui.result, run = getRun();
    goMenu();
    if (!r || !run || !r.won) { openFortuna(); return; }
    if (r.final) { goEndless(run); saveFortuna(); }
    openShop();
  });
  $('fr-menu').addEventListener('click', goMenu);
}
