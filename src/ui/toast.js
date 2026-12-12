import { $ } from '../util/dom.js';
import { TIERS } from '../achievements/tiers.js';
import { RARITY } from '../progress/rarity.js';
import { playSfx } from '../audio/index.js';
import { vibrate } from '../input/haptics.js';
import { rumble } from '../input/gamepad/rumble.js';
import { toastIcon } from './toastIcon.js';
import { trophyArtUrl } from './trophyArtUrl.js';

const SHOW_MS = 3200;
const queue = [];
let busy = false;

function next() {
  const a = queue.shift();
  if (!a) { busy = false; return; }
  busy = true;
  const tier = TIERS[a.tier] || TIERS.gold;
  const color = a.color || tier.color;
  const kicker = a.kicker || `Logro desbloqueado · ${RARITY[a.tier].name}`;
  if (!a.id) { show(a, color, kicker); return; } // aviso sin medalla: su icono es texto
  const img = new Image();
  img.src = trophyArtUrl(a.id);
  // la medalla se descodifica antes de mostrarse: así nunca aparece el hueco vacío un instante
  Promise.race([img.decode ? img.decode().catch(() => {}) : Promise.resolve(), new Promise((r) => setTimeout(r, 350))]).then(() => show(a, color, kicker));
}

function show(a, color, kicker) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.style.setProperty('--tier', color);
  el.innerHTML = `<span class="toast-icon">${toastIcon(a)}</span><span class="toast-text"><small>${kicker}</small><b>${a.name}</b><em>${a.desc}</em></span>`;
  $('toasts').appendChild(el);
  if (!a.quiet) { // un aviso de regla no suena como un logro
    playSfx('achievement', { tier: a.tier });
    vibrate([10, 40, 10]);
    rumble(0.4, 120);
  }
  setTimeout(() => {
    el.classList.add('out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 600);
    next();
  }, SHOW_MS);
}

/** Aviso de logro desbloqueado. Si llegan varios, se muestran en fila. */
export function showToast(achievement) {
  queue.push(achievement);
  if (!busy) next();
}
