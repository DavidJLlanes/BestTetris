import { boosterById } from '../config/boosters.js';
import { spendCoins } from './spendCoins.js';
import { giveBoost } from './giveBoost.js';
import { boostOpen } from '../progress/boostOpen.js';

/** Compra una unidad de un potenciador ya abierto con monedas. Devuelve si se pudo. */
export function buyBoost(id) {
  const b = boosterById(id);
  if (!b || !boostOpen(b) || !spendCoins(b.price)) return false; // uno sin abrir no se vende
  giveBoost(id, 1);
  return true;
}
