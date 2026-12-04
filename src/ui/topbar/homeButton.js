import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';
import { goMenu } from '../../app/goMenu.js';
import { leaveVersus } from '../../versus/startVersus.js';
import { initAudio, menuChord } from '../../audio/index.js';
import { vibrate } from '../../input/haptics.js';
import { forfeits } from '../../app/forfeit/forfeits.js';

const LIVE = new Set(['play', 'countdown', 'versus', 'vcount', 'mosaico']); // partida en marcha: pide confirmación
const ARM_MS = 2600;
const ASK = '¿Salir?', ASK_FORFEIT = '¿Rendirte?'; // en Fortuna salir a medias es perder la partida

/** ¿Hace falta un segundo toque? Con partida en marcha, o en la pausa de una ronda que se perdería. */
const needsConfirm = () => LIVE.has(app.screen) || forfeits(app.game);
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
 * Si hay una partida en marcha (o una ronda de Fortuna en pausa, que se perdería), el primer toque lo «arma» (se despliega «¿Salir?») y hace falta
 * un segundo toque en 2,6 s, para no perder una partida por un roce.
 */
export function bindHomeButton() {
  const btn = $('btn-home');
  btn.addEventListener('click', () => {
    initAudio();
    if (!needsConfirm() || btn.classList.contains('armed')) { clearTimeout(armTimer); goHome(); return; }
    btn.querySelector('.home-ask').textContent = forfeits(app.game) ? ASK_FORFEIT : ASK;
    btn.classList.add('armed');
    vibrate(10);
    clearTimeout(armTimer);
    armTimer = setTimeout(() => btn.classList.remove('armed'), ARM_MS);
  });
}
