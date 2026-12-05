import { $ } from '../../util/dom.js';
import { load } from '../../storage/store.js';
import { getJourney } from '../../journey/progress/journeyStore.js';
import { frontier } from '../../journey/progress/unlocks.js';
import { totalStars, maxStars } from '../../journey/progress/stars.js';
import { TRAMOS } from '../../journey/tramos.js';
import { openJourney } from '../../journey/ui/openJourney.js';
import { openFortuna } from '../../fortuna/flow/openFortuna.js';
import { getMode } from '../../modes/registry.js';
import { startGame } from '../../app/startGame.js';
import { setMenuKey, menuChord } from '../../audio/index.js';
import { launchCard } from '../modeCards/launchCard.js';
import { renderHeroSky } from './heroSky.js';
import { paintMenuSky } from '../../menuScene/paintSky.js';

let selected = 'journey';
const DESTINATIONS = { journey: 'Viaje', fortuna: 'Fortuna', mosaico: 'Mosaico' };

/**
 * El botón grande de la pantalla principal. La primera vez lleva al tutorial; después, al Viaje,
 * a la constelación por la que vas, con tus estrellas como barra de progreso.
 */
export function refreshPlayButton() {
  const btn = $('btn-play');
  const fresh = !load('tutorialDone', false);
  const p = getJourney(), front = frontier(p), tramo = TRAMOS[front.tramo] || TRAMOS[0];
  btn.dataset.target = selected === 'journey' && fresh ? 'tutorial' : selected;
  $('play-sub').textContent = selected === 'journey'
    ? fresh ? 'Tutorial · aprende en 1 minuto' : `Viaje · ${front.num}. ${front.sky.name} · ${tramo.name}`
    : `${DESTINATIONS[selected]} · ${getMode(selected).description}`;
  btn.setAttribute('aria-label', `Jugar: ${$('play-sub').textContent}`);
  const stars = totalStars(p);
  $('play-bar').style.transform = `scaleX(${fresh ? 0 : Math.max(0.02, stars / maxStars()).toFixed(3)})`;
  $('play-stars').textContent = fresh ? '' : `${stars}★`;
  const colors = selected === 'fortuna' ? ['#ffd34f', '#c07bff'] : selected === 'mosaico' ? ['#46e6ff', '#ff3fd2'] : tramo.colors;
  btn.style.setProperty('--t1', colors[0]);
  btn.style.setProperty('--t2', colors[1]);
  document.getElementById('ov-menu').style.setProperty('--tramo', tramo.nebula[0]);
  document.getElementById('ov-menu').style.setProperty('--tramo2', tramo.nebula[1]);
  setMenuKey(tramo.transpose);
  renderHeroSky(front);
  requestAnimationFrame(() => paintMenuSky(front)); // tras mostrarse, con su tamaño ya medido
}

export function bindPlayButton() {
  const btn = $('btn-play');
  document.querySelector('.hero-destinations').addEventListener('click', (e) => {
    const option = e.target.closest('[data-play-mode]');
    if (!option) return;
    selected = option.dataset.playMode;
    document.querySelectorAll('[data-play-mode]').forEach((el) => {
      const on = el === option;
      el.classList.toggle('on', on);
      el.setAttribute('aria-pressed', String(on));
    });
    refreshPlayButton();
  });
  $('hero-sky').addEventListener('click', () => { menuChord(); launchCard($('hero-sky'), openJourney, { to: 'screen' }); });
  btn.addEventListener('click', () => {
    menuChord();
    const target = btn.dataset.target;
    launchCard(btn, () => (target === 'tutorial' ? startGame('tutorial') : target === 'fortuna' ? openFortuna() : target === 'mosaico' ? getMode('mosaico').opens() : openJourney()), { to: target === 'tutorial' ? 'board' : 'screen' });
  });
}
