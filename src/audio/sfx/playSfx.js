import { audio } from '../context.js';
import { SFX } from './library.js';

/** Reproduce un efecto ya mismo (con 5 ms de margen para no cortar el ataque). */
export function playSfx(name, options = {}) {
  if (!audio.ctx || audio.muted || !SFX[name]) return;
  if (name === 'ui' || name === 'focus') audio.lastUi = performance.now(); // los sonidos de interfaz genéricos no se doblan
  SFX[name](audio.sfx, audio.ctx.currentTime + 0.005, options);
}
