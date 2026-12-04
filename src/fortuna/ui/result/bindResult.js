import { $ } from '../../../util/dom.js';
import { goMenu } from '../../../app/goMenu.js';
import { onOpen, stackBelow } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { getRun, getMeta, saveFortuna } from '../../run/fortunaStore.js';
import { goEndless } from '../../run/nextRound.js';
import { openShop } from '../../flow/openShop.js';
import { openFortuna } from '../../flow/openFortuna.js';
import { ui } from '../../flow/state.js';
import { fortunaCard } from '../share/fortunaCard.js';
import { shareCard } from '../../../share/shareCard.js';
import { emit } from '../../../app/bus.js';

/** Botones del final de ronda; al abrirse suenan las monedas una a una. */
export function bindResult() {
  onOpen('ov-fresult', () => {
    const r = ui.result;
    if (!r) return;
    const n = r.won && !r.final ? r.reward.rows.length + 1 : 0;
    for (let i = 0; i < n; i++) setTimeout(() => playSfx('jReward', { i }), 300 + i * 220);
    if ((r.mastered || []).length) setTimeout(() => playSfx('fStar'), 500 + n * 220); // estrella de maestría
  });
  $('fr-next').addEventListener('click', () => {
    const r = ui.result, run = getRun();
    goMenu();
    if (!r || !run || !r.won || (r.final && run.challenge)) { openFortuna(); return; } // perdida o desafío completado: al inicio
    if (r.final) { goEndless(run); saveFortuna(); }
    openShop();
    if (!run.tutorial) stackBelow('ov-fortuna', 'ov-fshop'); // volver atrás desde la tienda o la sala lleva al inicio de Fortuna (con «Continuar»)
  });
  $('fr-menu').addEventListener('click', goMenu);
  $('fr-share-go').addEventListener('click', async () => {
    const r = ui.result;
    if (!r) return;
    const canvas = await fortunaCard(r.run, { won: !!(r.final || r.run.endless), code: $('fr-code').textContent });
    const how = await shareCard(canvas, 'fortuna');
    if (how !== 'cancelled') emit('fortuna', { kind: 'share', run: r.run, meta: getMeta() });
  });
}
