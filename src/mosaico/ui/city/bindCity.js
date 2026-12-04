import { $ } from '../../../util/dom.js';
import { playSfx } from '../../../audio/index.js';
import { vibrate } from '../../../input/haptics.js';
import { emit } from '../../../app/bus.js';
import { getMosaico } from '../../store/mosaicoStore.js';
import { pushOverlay } from '../../../ui/overlays.js';
import { registerTabs } from '../../../ui/nav/navHandlers.js';
import { nopeCard } from '../../../ui/modeCards/nopeCard.js';
import { BARRIOS } from '../../config/barrios.js';
import { lightVenue } from '../../progress/lightVenue.js';
import { mapState } from '../map/mapState.js';
import { renderMap } from '../map/renderMap.js';
import { renderHub } from '../renderHub.js';
import { renderCity } from './renderCity.js';

/** Iluminar barrios: abrir desde el mapa, cambiar de barrio (LB/RB o Q/E) y encender locales. */
export function bindCity() {
  $('mz-light').addEventListener('click', () => { playSfx('ui'); renderCity(); pushOverlay('ov-mcity'); });
  registerTabs('ov-mcity', (d) => {
    const b = Math.max(0, Math.min(BARRIOS.length - 1, mapState.barrio + d));
    if (b === mapState.barrio) return;
    mapState.barrio = b; mapState.touched = true;
    playSfx('focus'); renderCity(); renderMap();
  });
  $('mc-venues').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-venue]');
    if (!btn) return;
    const k = +btn.dataset.venue;
    if (!lightVenue(mapState.barrio, k)) { nopeCard(btn); return; }
    playSfx('mUnlock'); playSfx('mCoin'); vibrate([10, 30, 10]);
    emit('mosaico', { kind: 'light', save: getMosaico() }); // logros
    renderCity(); renderHub();
    const li = $('mc-venues').children[k];
    if (li) li.classList.add('just');
    const next = $('mc-venues').querySelector('[data-venue]');
    if (next) next.focus();
  });
}
