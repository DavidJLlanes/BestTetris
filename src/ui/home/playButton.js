import { $ } from '../../util/dom.js';
import { load } from '../../storage/store.js';
import { getJourney } from '../../journey/progress/journeyStore.js';
import { frontier } from '../../journey/progress/unlocks.js';
import { totalStars, maxStars } from '../../journey/progress/stars.js';
import { TRAMOS } from '../../journey/tramos.js';
import { openJourney } from '../../journey/ui/openJourney.js';
import { startGame } from '../../app/startGame.js';
import { setMenuKey, menuChord } from '../../audio/index.js';
import { launchCard } from '../modeCards/launchCard.js';
import { renderHeroSky } from './heroSky.js';
import { paintMenuSky } from '../../menuScene/paintSky.js';

/**
 * El botón grande de la pantalla principal. La primera vez lleva al tutorial; después, al Viaje,
 * a la constelación por la que vas, con tus estrellas como barra de progreso.
 */
export function refreshPlayButton() {
  const btn = $('btn-play');
  const fresh = !load('tutorialDone', false);
  const p = getJourney(), front = frontier(p), tramo = TRAMOS[front.tramo] || TRAMOS[0];
  btn.dataset.target = fresh ? 'tutorial' : 'journey';
  $('play-sub').textContent = fresh ? 'Empieza por aquí: aprende en 1 minuto' : `${front.num}. ${front.sky.name} · ${tramo.name}`;
  const stars = totalStars(p);
  $('play-bar').style.transform = `scaleX(${fresh ? 0 : Math.max(0.02, stars / maxStars()).toFixed(3)})`;
  $('play-stars').textContent = fresh ? '' : `${stars}★`;
  btn.style.setProperty('--t1', tramo.colors[0]);
  btn.style.setProperty('--t2', tramo.colors[1]);
  document.getElementById('ov-menu').style.setProperty('--tramo', tramo.nebula[0]);
  document.getElementById('ov-menu').style.setProperty('--tramo2', tramo.nebula[1]);
  setMenuKey(tramo.transpose);
  renderHeroSky(front);
  requestAnimationFrame(() => paintMenuSky(front)); // tras mostrarse, con su tamaño ya medido
}

export function bindPlayButton() {
  const btn = $('btn-play');
  $('hero-sky').addEventListener('click', () => { menuChord(); launchCard($('hero-sky'), openJourney, { to: 'screen' }); });
  btn.addEventListener('click', () => {
    menuChord();
    launchCard(btn, () => (btn.dataset.target === 'tutorial' ? startGame('tutorial') : openJourney()), { to: btn.dataset.target === 'tutorial' ? 'board' : 'screen' });
  });
}
