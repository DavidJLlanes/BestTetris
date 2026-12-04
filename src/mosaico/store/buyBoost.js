import { boosterById } from '../config/boosters.js';
import { spendCoins } from './spendCoins.js';
import { giveBoost } from './giveBoost.js';

/** Compra una unidad de un potenciador con monedas. Devuelve si se pudo. */
export function buyBoost(id) {
  const b = boosterById(id);
  if (!b || !spendCoins(b.price)) return false;
  giveBoost(id, 1);
  return true;
}
