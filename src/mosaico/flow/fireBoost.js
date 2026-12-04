import { playSfx } from '../../audio/index.js';
import { emit } from '../../app/bus.js';
import { vibrate } from '../../input/haptics.js';
import { boosterById } from '../config/boosters.js';
import { applyBoost } from '../core/boost/applyBoost.js';
import { takeBoost } from '../store/takeBoost.js';
import { buyBoost } from '../store/buyBoost.js';
import { boostCount } from '../store/boostCount.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { spawnBoost } from '../fx/spawnBoost.js';
import { afterChange } from './afterChange.js';
import { mz } from './state.js';

/**
 * Usa de verdad un potenciador: si no quedan unidades se compra una con monedas, se aplica y, si
 * no hace nada (casilla vacía…), no se gasta. Devuelve si se usó.
 */
export function fireBoost(id, arg) {
  const g = mz.game, b = boosterById(id);
  if (!boostCount(id) && !buyBoost(id)) { playSfx('denied'); return false; }
  const r = applyBoost(g, id, arg);
  if (!r) { playSfx('denied'); return false; }
  takeBoost(id);
  const s = getMosaico().stats;
  s.boosts = (s.boosts || 0) + 1;
  saveMosaico();
  mz.aim = null;
  spawnBoost(r, b, arg, mz.layout, document.documentElement.classList.contains('q-low'));
  playSfx(b.aim ? 'mBoom' : 'mBoost', { id });
  vibrate(b.aim ? 30 : 12);
  emit('mosaicoPlay', { r: { id }, mz: g }); // logros
  afterChange();
  return true;
}
