import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { goMenu } from '../../app/goMenu.js';
import { leaveVersus } from '../../versus/startVersus.js';
import { initAudio, menuChord } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';

const LIVE = new Set(['play', 'countdown', 'versus', 'vcount', 'mosaico']); // partida en marcha: pide confirmación
const ARM_MS = 2600;
let armTimer = 0;

function goHome() {
  const btn = $('btn-home');
  btn.classList.remove('armed');
  btn.classList.add('going');
  setTimeout(() => btn.classList.remove('going'), 700);
  menuChord();
  if (document.body.classList.contains('versus-on')) leaveVersus(goMenu); else goMenu();
}

/**
 * Botón de inicio de la barra superior: vuelve a la pantalla principal desde cualquier sitio.
 * Si hay una partida en marcha, el primer toque lo «arma» (se despliega «¿Salir?») y hace falta
 * un segundo toque en 2,6 s, para no perder una partida por un roce.
 */
export function bindHomeButton() {
  const btn = $('btn-home');
  btn.addEventListener('click', () => {
    initAudio();
    if (!LIVE.has(app.screen) || btn.classList.contains('armed')) { clearTimeout(armTimer); goHome(); return; }
    btn.classList.add('armed');
    vibrate(10);
    clearTimeout(armTimer);
    armTimer = setTimeout(() => btn.classList.remove('armed'), ARM_MS);
  });
}
