import { app } from '../../app/state.js';
import { audio } from '../../audio/context.js';
import { playSfx } from '../../audio/index.js';

const RECENT_MS = 90, NOTCH_MS = 55;
const recent = () => performance.now() - audio.lastUi < RECENT_MS;

/**
 * Sonido de interfaz coherente en toda la app: cada botón y pestaña hace un clic de cristal
 * (salvo los que ya suenan con su propia nota), los interruptores suben o bajan y los
 * deslizadores marcan muescas según su valor. Durante la partida no suena nada de esto.
 */
export function bindUiSounds() {
  let lastNotch = 0;
  document.addEventListener('click', (e) => {
    if (app.screen === 'play' || app.screen === 'countdown') return;
    const el = e.target.closest('button, [role="tab"], .btn, a[href]');
    if (!el || el.disabled || el.closest('#touch')) return;
    setTimeout(() => { if (!recent()) playSfx('tap'); }, 0); // después de los suyos: si ya sonó algo, no se dobla
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.type === 'checkbox' && !recent()) playSfx('toggle', { on: el.checked });
  });
  document.addEventListener('input', (e) => {
    const el = e.target, now = performance.now();
    if (el.type !== 'range' || now - lastNotch < NOTCH_MS) return;
    lastNotch = now;
    const min = +el.min || 0, max = +el.max || 100;
    playSfx('notch', { k: (el.value - min) / (max - min || 1) });
  });
}
