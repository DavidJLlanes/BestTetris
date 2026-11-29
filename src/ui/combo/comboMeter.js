import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { comboPhrase } from './comboPhrases.js';

const FULL = 10; // con este combo la barra está llena
let last = -1, el = null, bar = null, num = null, txt = null, hideT = 0;

/**
 * Medidor de racha sobre el tablero: aparece con el primer combo, crece con cada limpieza
 * seguida y, cuando la racha se rompe, estalla con su frase y se va. Solo transform y opacity.
 */
export function bindComboMeter() {
  el = $('combo-meter'); bar = el.querySelector('i'); num = el.querySelector('b'); txt = el.querySelector('small');
}

export function updateComboMeter(g) {
  if (!el) return;
  const combo = g && app.screen === 'play' ? Math.max(0, g.combo) : 0;
  if (combo === last) return;
  const prev = last; last = combo;
  clearTimeout(hideT);
  if (combo > 0) {
    num.textContent = `×${combo + 1}`;
    txt.textContent = comboPhrase(combo + 1);
    el.style.setProperty('--fill', Math.min(1, (combo + 1) / (FULL + 1)).toFixed(3));
    el.classList.remove('burst');
    el.classList.add('on');
    if (combo > prev) { el.classList.remove('grow'); void el.offsetWidth; el.classList.add('grow'); }
  } else if (prev > 0) {
    el.classList.add('burst'); // la racha se rompe: estalla y desaparece
    hideT = setTimeout(() => el.classList.remove('on', 'burst', 'grow'), 650);
  } else el.classList.remove('on', 'burst', 'grow');
}
