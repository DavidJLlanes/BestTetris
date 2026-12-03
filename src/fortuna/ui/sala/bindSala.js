import { $ } from '../../../util/dom.js';
import { onOpen, pushOverlay } from '../../../ui/overlays.js';
import { goMenu } from '../../../app/goMenu.js';
import { getRun, getMeta, saveFortuna, inSandbox } from '../../run/fortunaStore.js';
import { startRound } from '../../flow/startRound.js';
import { confirmTap } from '../confirmTap.js';
import { emit } from '../../../app/bus.js';
import { renderSala } from './renderSala.js';
import { openFortuna } from '../../flow/openFortuna.js';
import { useRunaHere } from '../shop/bindShop.js';
import { skipRound } from '../../run/skipRound.js';
import { openPack } from '../../flow/openPack.js';
import { playSfx } from '../../../audio/index.js';

/** Botones de la sala: jugar, ver la bolsa y las jugadas, abandonar. */
export function bindSala() {
  onOpen('ov-fsala', renderSala);
  $('fs-play').addEventListener('click', startRound);
  $('fs-skip').addEventListener('click', (e) => {
    const b = e.target.closest('#fs-skip-go'), run = getRun();
    if (!b || !run || !confirmTap(b, '¿Seguro?')) return;
    const v = skipRound(run);
    if (!v) return;
    playSfx('jReward', { i: 3 });
    saveFortuna();
    emit('fortuna', { kind: 'skip', run, meta: getMeta(), vale: v.id, practice: inSandbox() });
    renderSala();
    if (v.pack) openPack(v.pack, 'vale');
  });
  $('fs-runas').addEventListener('click', (e) => {
    const b = e.target.closest('[data-use-runa]'), run = getRun();
    if (b && run && useRunaHere(run, +b.dataset.useRuna, (t) => { $('fs-note').textContent = t; })) renderSala();
  });
  $('fs-back').addEventListener('click', goMenu);
  $('fs-deck').addEventListener('click', () => pushOverlay('ov-fdeck'));
  $('fs-plays').addEventListener('click', () => pushOverlay('ov-fplays'));
  $('fs-quit').addEventListener('click', (e) => {
    if (!confirmTap(e.currentTarget, '¿Abandonar?')) return;
    const run = getRun();
    if (run) { run.phase = 'over'; saveFortuna(); emit('fortuna', { kind: 'quit', run, meta: getMeta() }); }
    goMenu(); openFortuna();
  });
}
