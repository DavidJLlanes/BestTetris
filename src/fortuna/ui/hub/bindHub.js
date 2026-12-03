import { $ } from '../../../util/dom.js';
import { onOpen, pushOverlay } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { BOLSAS } from '../../config/bolsas.js';
import { getMeta, getRun } from '../../run/fortunaStore.js';
import { bolsaOpen } from '../../unlock/bolsaOpen.js';
import { riskOpen } from '../../unlock/riskOpen.js';
import { beginRun } from '../../flow/beginRun.js';
import { resumeRun } from '../../flow/resumeRun.js';
import { openSala } from '../../flow/openSala.js';
import { confirmTap } from '../confirmTap.js';
import { ui } from '../../flow/state.js';
import { renderHub } from './renderHub.js';
import { startTutorial } from '../../tutorial/startTutorial.js';

/** Botones del inicio de Fortuna. */
export function bindHub() {
  onOpen('ov-fortuna', renderHub);
  $('f-bolsas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-bolsa]');
    if (!b) return;
    if (!bolsaOpen(BOLSAS.find((x) => x.id === b.dataset.bolsa))) { playSfx('denied'); return; }
    ui.bolsa = b.dataset.bolsa; playSfx('ui'); renderHub();
    $('f-bolsas').querySelector(`[data-bolsa=${ui.bolsa}]`).focus({ preventScroll: true });
  });
  $('f-risks').addEventListener('click', (e) => {
    const b = e.target.closest('[data-risk]');
    if (!b) return;
    ui.risk = +b.dataset.risk; playSfx(riskOpen(ui.risk, getMeta()) ? 'ui' : 'denied'); renderHub();
    $('f-risks').querySelector(`[data-risk="${ui.risk}"]`).focus({ preventScroll: true });
  });
  $('f-continue').addEventListener('click', (e) => { if (e.target.closest('#f-resume')) resumeRun(); });
  $('f-start').addEventListener('click', (e) => {
    if (!riskOpen(ui.risk, getMeta())) { playSfx('denied'); return; }
    const run = getRun();
    if (run && ['intro', 'shop', 'play'].includes(run.phase) && !confirmTap(e.currentTarget, '¿Seguro? Se pierde la partida en curso')) return;
    beginRun(ui.bolsa, ui.risk);
    playSfx('jUnlock');
    openSala();
  });
  $('f-collection').addEventListener('click', () => pushOverlay('ov-fcollection'));
  $('f-plays-hub').addEventListener('click', () => pushOverlay('ov-fplays'));
  $('f-howto').addEventListener('click', () => pushOverlay('ov-fhowto'));
  $('f-tutorial').addEventListener('click', startTutorial);
  $('f-learn-go').addEventListener('click', startTutorial);
}
