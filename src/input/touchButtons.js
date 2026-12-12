import { press, release } from './press.js';
import { vibrate } from './haptics.js';
import { setInput } from './setInput.js';

// Girar, reservar y soltar vibran desde la jugada (hapticReactions), así no vibran dos veces
const BUZZ = { left: 4, right: 4, soft: 4 };

/**
 * Botones táctiles: responden al tocar (pointerdown), no al levantar el dedo. El botón se suelta
 * una sola vez por pulsación: con pointerup, pointercancel o al perder la captura del dedo (si el
 * navegador se come el final del toque, el botón no se queda pulsado ni la pieza sigue moviéndose).
 */
export function bindTouchButtons(root) {
  root.querySelectorAll('[data-act]').forEach((b) => {
    const act = b.dataset.act;
    let on = false;
    const down = (e) => {
      e.preventDefault();
      if (on) release(act); // un toque anterior que no llegó a soltarse
      on = true;
      b.classList.add('down');
      try { b.setPointerCapture(e.pointerId); } catch { /* sin captura */ }
      setInput('touch');
      if (BUZZ[act]) vibrate(BUZZ[act]);
      press(act);
    };
    const up = (e) => {
      if (e.cancelable) e.preventDefault();
      b.classList.remove('down');
      if (!on) return;
      on = false;
      release(act);
    };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('lostpointercapture', up);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
}
