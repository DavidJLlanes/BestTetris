import { COINS } from '../config/economy.js';
import { getMosaico } from './mosaicoStore.js';

/**
 * Monedas que tiene el jugador. Se guardan como dos contadores que solo crecen (ganadas y gastadas)
 * para que el progreso se fusione bien entre dispositivos.
 */
export function coins() {
  const d = getMosaico();
  return Math.max(0, COINS.start + (d.earned || 0) - (d.spent || 0));
}
