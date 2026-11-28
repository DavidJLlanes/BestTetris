import { vibrate } from '../../input/haptics.js';
import { cardPortal } from './portal.js';

const LAUNCH_MS = 260;
let busy = false;

/**
 * Pulsar una tarjeta: una pieza cae sobre ella y la «completa» con un destello, vibra, y la
 * tarjeta crece hasta convertirse en el tablero mientras empieza la partida.
 * { to: 'screen' } cuando lo que se abre ocupa toda la pantalla (el mapa del Viaje).
 */
export function launchCard(card, go, { to = 'board' } = {}) {
  if (busy) return;
  busy = true;
  vibrate(14);
  card.classList.add('launch');
  const drop = document.createElement('i');
  drop.className = 'drop-piece';
  drop.setAttribute('aria-hidden', 'true');
  card.appendChild(drop);
  setTimeout(() => {
    busy = false;
    cardPortal(card, to);
    go();
    setTimeout(() => { card.classList.remove('launch'); drop.remove(); }, 450);
  }, LAUNCH_MS);
}
