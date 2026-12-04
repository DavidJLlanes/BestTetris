import { $ } from '../../util/dom.js';
import { onOpen, pushOverlay } from '../../ui/overlays.js';
import { registerTabs } from '../../ui/nav/navHandlers.js';
import { menuChord, playSfx } from '../../audio/index.js';
import { renderHub } from './renderHub.js';
import { startMosaico } from '../flow/startMosaico.js';
import { stepBarrio } from './map/stepBarrio.js';
import { mapState } from './map/mapState.js';
import { nextLevel } from '../progress/nextLevel.js';
import { levelOpen } from '../progress/levelOpen.js';
import { LEVELS_PER_BARRIO } from '../config/barrios.js';
import { nopeCard } from '../../ui/modeCards/nopeCard.js';
import { openLevel } from './level/openLevel.js';
import { grantBoosts } from '../progress/grantBoosts.js';
import { openDaily } from './daily/openDaily.js';

/** Inicio de Mosaico: mapa por barrios (flechas, LB/RB o Q/E), niveles, partida libre y reglas. */
export function bindHub() {
  onOpen('ov-mosaico', () => { if (!mapState.touched) mapState.barrio = Math.floor((nextLevel() - 1) / LEVELS_PER_BARRIO); grantBoosts(); renderHub(); });
  registerTabs('ov-mosaico', (d) => { mapState.touched = true; stepBarrio(d); });
  $('mz-bprev').addEventListener('click', () => { mapState.touched = true; stepBarrio(-1); });
  $('mz-bnext').addEventListener('click', () => { mapState.touched = true; stepBarrio(1); });
  $('mz-levels').addEventListener('click', (e) => {
    const b = e.target.closest('[data-level]');
    if (!b) return;
    const n = +b.dataset.level;
    if (!levelOpen(n)) { nopeCard(b); return; }
    playSfx('ui');
    openLevel(n);
  });
  $('mz-free-go').addEventListener('click', () => { menuChord(); startMosaico('free'); });
  $('mz-daily-go').addEventListener('click', () => { playSfx('ui'); openDaily(); });
  $('mz-howto').addEventListener('click', () => { playSfx('ui'); pushOverlay('ov-mhowto'); });
}
