import { fx } from './state.js';

/** Borra todos los efectos (al empezar o salir). */
export function resetFx() {
  fx.pops.clear(); fx.vanish.length = 0; fx.bands.length = 0; fx.parts.length = 0; fx.texts.length = 0;
  fx.shake = 0; fx.back = null; fx.glow = 0; fx.spin = null;
}
