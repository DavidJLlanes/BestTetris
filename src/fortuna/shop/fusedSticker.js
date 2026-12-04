import { PEGATINAS } from '../config/pegatinas.js';

/**
 * Pegatina que hereda una fusión: la efímera manda (con las rondas que menos le queden), luego la
 * de alquiler y luego la eterna. Así fundir no sirve para quitarse una pegatina mala.
 */
export function fusedSticker(A, B) {
  const has = (k) => A.stk === k || B.stk === k;
  if (has('efimero')) {
    const left = (t) => (t.stk === 'efimero' ? t.left ?? PEGATINAS.efimero.rounds : Infinity);
    return { stk: 'efimero', left: Math.min(left(A), left(B)) };
  }
  if (has('alquiler')) return { stk: 'alquiler' };
  if (has('eterno')) return { stk: 'eterno' };
  return {};
}
