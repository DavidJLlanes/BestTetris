import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { load } from '../../storage/store.js';
import { loadIdentity } from '../../storage/identity.js';
import { loadDays } from '../../storage/days.js';
import { streak } from '../../progress/streak.js';
import { TIERS } from '../../achievements/tiers.js';
import { paintAvatar } from '../identityBadge.js';
import { nextTrophy } from './nextTrophy.js';
import { welcomeGreeting } from './welcomeGreeting.js';
import { streakLine } from './streakLine.js';

const SHOW_MS = 5200;
let shown = false;

/**
 * Bienvenida personal al abrir el juego (una vez por sesión): foto, saludo, racha y el
 * próximo trofeo. Se cierra sola o al tocarla, y no sale en el tutorial ni en una partida.
 */
export function showWelcome() {
  const el = $('welcome');
  if (shown || !el || !load('tutorialDone', false) || app.screen !== 'menu') return;
  shown = true;
  const id = loadIdentity(), t = nextTrophy();
  paintAvatar($('wc-avatar'), id);
  $('wc-hi').textContent = welcomeGreeting(id.name);
  $('wc-streak').textContent = streakLine(streak(loadDays()));
  const tr = $('wc-trophy');
  tr.hidden = !t;
  if (t) {
    tr.style.setProperty('--tier', TIERS[t.tier].color);
    tr.querySelector('b').textContent = t.icon || '★';
    tr.querySelector('span').textContent = `Próximo trofeo: ${t.name} · ${t.desc}`;
  }
  el.hidden = false;
  requestAnimationFrame(() => el.classList.add('in'));
  const close = () => {
    if (!el.classList.contains('in')) return;
    el.classList.remove('in');
    setTimeout(() => { el.hidden = true; }, 420);
  };
  el.addEventListener('pointerdown', close, { once: true });
  setTimeout(close, SHOW_MS);
}
