import { $ } from '../../util/dom.js';

let spot = null, done = null;

function clearSpot() { if (spot) spot.classList.remove('f-spot'); spot = null; }

/**
 * Bocadillo del tutorial fuera de la partida: un texto, el paso en que vas y un botón para seguir.
 * spotId resalta un elemento de la pantalla; el bocadillo se pone arriba o abajo para no taparlo.
 * Sin onNext no hay botón: se sigue cuando el jugador pulsa lo resaltado.
 */
export function showCoach({ text, step = '', spotId = null, next = 'Siguiente', onNext = null }) {
  const box = $('f-coach');
  clearSpot();
  spot = spotId ? $(spotId) : null;
  if (spot) { spot.classList.add('f-spot'); spot.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  $('f-coach-text').textContent = text;
  $('f-coach-step').textContent = step;
  const btn = $('f-coach-next');
  btn.hidden = !onNext;
  btn.textContent = next;
  done = onNext;
  box.hidden = false;
  requestAnimationFrame(() => {
    const r = spot && spot.getBoundingClientRect();
    box.classList.toggle('top', !!r && r.top + r.height / 2 > innerHeight * 0.55);
    box.classList.remove('in'); void box.offsetWidth; box.classList.add('in');
  });
}

export function hideCoach() { clearSpot(); done = null; $('f-coach').hidden = true; }

/** Botones del bocadillo: seguir y saltar el tutorial. */
export function bindCoach(onSkip) {
  $('f-coach-next').addEventListener('click', () => { const f = done; if (f) f(); });
  $('f-coach-skip').addEventListener('click', onSkip);
}
