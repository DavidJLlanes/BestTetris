import { app } from '../../app/state.js';
import { startMenuAmbience, stopMenuAmbience } from '../../audio/index.js';

/**
 * Enciende el colchón sonoro mientras se está en los menús (pantalla principal, mapa, paneles)
 * y en la pausa (la música de la partida calla y queda este fondo tranquilo); lo apaga al jugar o al dejar la pestaña. El audio solo existe tras el primer gesto, así que
 * se comprueba con calma cada medio segundo.
 */
export function watchAmbience() {
  const tick = () => {
    if ((app.screen === 'menu' || app.screen === 'pause') && !document.hidden) startMenuAmbience();
    else stopMenuAmbience();
  };
  setInterval(tick, 500);
  document.addEventListener('visibilitychange', tick);
}
