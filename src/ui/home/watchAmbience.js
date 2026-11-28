import { app } from '../../app/state.js';
import { startMenuAmbience, stopMenuAmbience } from '../../audio/index.js';

/**
 * Enciende el colchón sonoro mientras se está en los menús (pantalla principal, mapa, paneles)
 * y lo apaga al jugar o al dejar la pestaña. El audio solo existe tras el primer gesto, así que
 * se comprueba con calma cada medio segundo.
 */
export function watchAmbience() {
  const tick = () => {
    if (app.screen === 'menu' && !document.hidden) startMenuAmbience();
    else stopMenuAmbience();
  };
  setInterval(tick, 500);
  document.addEventListener('visibilitychange', tick);
}
