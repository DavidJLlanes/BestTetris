import { $ } from '../../util/dom.js';
import { app } from '../../app/state.js';

const TEXT = {
  keys: 'Flechas: mover · Q/E: cambiar pieza · Espacio: colocar · Esc: pausa',
  pad: 'Cruceta: mover · LB/RB: cambiar pieza · A: colocar · Start: pausa',
};

/** Pista de controles bajo el tablero (solo con teclado o mando; en táctil no hace falta). */
export function keyHint() {
  const t = TEXT[app.lastInput] || '';
  const el = $('mz-keys');
  if (el.textContent !== t) el.textContent = t;
}
