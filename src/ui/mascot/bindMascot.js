import { $ } from '../../util/dom.js';
import { mascotSvg } from './mascotSvg.js';
import { mascotLine } from './mascotLines.js';
import { menuNote } from '../../audio/index.js';

const SAY_EVERY = 22000, SAY_FOR = 5200;
let said = 0, sayTimer = 0, hideTimer = 0;

/** Pone a Pris en un hueco: parpadea de vez en cuando y mira hacia (x, y) de la pantalla. */
export function mountMascot(host) {
  host.innerHTML = `${mascotSvg()}<span class="pris-say" role="status"></span>`;
  host.classList.add('pris');
  const blink = () => {
    host.classList.add('blink');
    setTimeout(() => host.classList.remove('blink'), 140);
    setTimeout(blink, 2600 + Math.random() * 3800);
  };
  setTimeout(blink, 1800);
  return host;
}

export function lookAt(host, x, y) {
  const r = host.getBoundingClientRect();
  const dx = (x - (r.left + r.width / 2)) / innerWidth, dy = (y - (r.top + r.height / 2)) / innerHeight;
  host.style.setProperty('--lx', Math.max(-1, Math.min(1, dx * 3)).toFixed(2));
  host.style.setProperty('--ly', Math.max(-1, Math.min(1, dy * 3)).toFixed(2));
}

/** Un bocadillo durante unos segundos. */
export function say(host, text) {
  const b = host.querySelector('.pris-say');
  b.textContent = text;
  host.classList.add('talk');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => host.classList.remove('talk'), SAY_FOR);
}

/** Salta de alegría (récord, jugar...). */
export function hop(host) {
  host.classList.remove('hop');
  void host.offsetWidth;
  host.classList.add('hop');
}

/** Pris en la pantalla principal: junto al botón Jugar, habla de vez en cuando y sigue lo que eliges. */
export function bindMenuMascot() {
  const host = mountMascot($('mascot'));
  const menu = $('ov-menu');
  const talk = () => {
    if (menu.hidden) return;
    if (said % 3 === 0 && document.querySelector('.welcome.in')) said++; // la bienvenida ya cuenta la racha
    say(host, mascotLine(said++));
  };
  const schedule = () => { clearInterval(sayTimer); sayTimer = setInterval(talk, SAY_EVERY); };
  menu.addEventListener('focusin', (e) => { const r = e.target.getBoundingClientRect(); lookAt(host, r.left + r.width / 2, r.top + r.height / 2); });
  menu.addEventListener('pointermove', (e) => lookAt(host, e.clientX, e.clientY), { passive: true });
  host.addEventListener('click', () => { hop(host); menuNote(0.9); talk(); schedule(); });
  $('btn-play').addEventListener('pointerenter', () => hop(host));
  new MutationObserver(() => { if (!menu.hidden) setTimeout(talk, 1400); }).observe(menu, { attributes: true, attributeFilter: ['hidden'] });
  setTimeout(talk, 2200);
  schedule();
}
