import { $ } from '../util/dom.js';
import { MODES, getMode } from '../modes/registry.js';
import { openJourney } from '../journey/ui/openJourney.js';
import { openFortuna } from '../fortuna/flow/openFortuna.js';
import { bestLabel } from '../storage/records.js';
import { onOpen, pushOverlay } from './overlays.js';
import { playSfx, menuChord } from '../audio/index.js';
import { getProfile } from '../storage/profile.js';
import { ALL_PUZZLES } from '../puzzles/registry.js';
import { startGame } from '../app/startGame.js';
import { save } from '../storage/store.js';
import { FAMILIES } from '../config/families.js';
import { modeCardHtml } from './modeCards/modeCardHtml.js';
import { bindCardTilt } from './modeCards/bindCardTilt.js';
import { launchCard } from './modeCards/launchCard.js';
import { refreshLocks } from './modeCards/refreshLocks.js';
import { nopeCard } from './modeCards/nopeCard.js';
import { bindFamilyTabs, refreshTutorialPromo } from './home/familyTabs.js';
import { swipeFamilies } from './home/swipeFamilies.js';
import { bindPlayButton, refreshPlayButton } from './home/playButton.js';
import { refreshPlayerChip } from './home/playerChip.js';
import { watchAmbience } from './home/watchAmbience.js';
import { focusNote } from './home/focusNote.js';
import { bindMenuMascot } from './mascot/bindMascot.js';
import { totalStars, maxStars } from '../journey/progress/stars.js';
import { getJourney } from '../journey/progress/journeyStore.js';

const FEATURED = 'journey'; // el modo destacado del menú
const BADGE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18.5h16M4.5 16 3 7l5 4 4-7 4 7 5-4-1.5 9z" fill="currentColor"/></svg>';
const PUZZLES = { id: 'puzzles', name: 'Puzles', description: 'Retos con solución, entrenador y editor', attrs: 'data-open-puzzles', best: 'id="puzzle-count"' };

/** Modos en el orden de sus familias (un modo nuevo que no esté en ninguna va al final). */
function ordered() {
  const all = [...MODES, PUZZLES];
  const listed = FAMILIES.flatMap((f) => f.modes).map((id) => all.find((m) => m.id === id)).filter(Boolean);
  return [...listed, ...all.filter((m) => !listed.includes(m))];
}

/** Primeras tarjetas de las familias con número impar de modos: van a lo ancho para no dejar hueco. */
const WIDE = new Set(FAMILIES.flatMap((f) => f.wide || (f.modes.length % 2 ? [f.modes[0]] : [])));

/** Pantalla principal: botón Jugar, pestañas de familias y tarjetas de modo generadas del registro. */
export function bindModeMenu() {
  const list = $('mode-list');
  list.innerHTML = ordered().map((m, i) => {
    const html = modeCardHtml({ ...m, featured: m.id === FEATURED, ribbon: m.id === FEATURED ? 'Recomendado' : '', wide: WIDE.has(m.id) }, i);
    return m.id === 'tutorial' ? `<div class="tutorial-promo">${html}<button type="button" class="tutorial-dismiss" data-tutorial-dismiss aria-label="Cerrar recomendación del tutorial" title="Cerrar recomendación">×</button></div>` : html;
  }).join('');
  bindFamilyTabs();
  bindCardTilt(list);
  swipeFamilies(list);
  bindPlayButton();
  watchAmbience();
  bindMenuMascot();
  list.addEventListener('click', (e) => {
    if (list.dataset.swiped) return;
    if (e.target.closest('[data-tutorial-dismiss]')) {
      playSfx('ui');
      save('tutorialBannerDismissed', true, { silent: true });
      refreshTutorialPromo();
      refreshPlayButton();
      return;
    }
    const b = e.target.closest('button[data-mode]'); // body también lleva data-mode
    if (b && b.classList.contains('locked')) { nopeCard(b); return; }
    if (b) {
      menuChord();
      const m = getMode(b.dataset.mode), screen = m.opensMap || m.opensHub || m.opens;
      launchCard(b, () => (m.opens ? m.opens() : m.opensMap ? openJourney() : m.opensHub ? openFortuna() : startGame(b.dataset.mode)), { to: screen ? 'screen' : 'board' });
    }
    const pz = e.target.closest('[data-open-puzzles]');
    if (pz) launchCard(pz, () => { playSfx('ui'); pushOverlay('ov-puzzles'); }, { to: 'screen' });
  });
  // con ratón, pasar por encima de una tarjeta suena como moverse con el mando
  list.addEventListener('pointerover', (e) => {
    const c = e.pointerType === 'mouse' && e.target.closest('.mode');
    if (c && !c.contains(e.relatedTarget)) focusNote(c, true);
  });
  onOpen('ov-menu', () => {
    const solved = getProfile().puzzles;
    const n = ALL_PUZZLES.filter((p) => solved[p.id] !== undefined).length;
    $('puzzle-count').innerHTML = n ? `${BADGE}${n}/${ALL_PUZZLES.length}` : '';
    refreshTutorialPromo();
    list.querySelectorAll('[data-best]').forEach((el) => {
      const best = el.dataset.best === FEATURED ? `${totalStars(getJourney())}/${maxStars()}` : bestLabel(el.dataset.best);
      el.innerHTML = best === '—' ? '' : `${BADGE}${best}`;
    });
    refreshLocks(list);
    refreshPlayButton();
    refreshPlayerChip();
  });
}
