import { $ } from '../../../util/dom.js';
import { onOpen, pushOverlay } from '../../../ui/overlays.js';
import { goMenu } from '../../../app/goMenu.js';
import { getRun, getMeta, saveFortuna } from '../../run/fortunaStore.js';
import { startRound } from '../../flow/startRound.js';
import { confirmTap } from '../confirmTap.js';
import { emit } from '../../../app/bus.js';
import { renderSala } from './renderSala.js';
import { openFortuna } from '../../flow/openFortuna.js';

/** Botones de la sala: jugar, ver la bolsa y las jugadas, abandonar. */
export function bindSala() {
  onOpen('ov-fsala', renderSala);
  $('fs-play').addEventListener('click', startRound);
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
