import { app } from '../../app/state.js';
import { setInput } from '../../input/setInput.js';
import { mz } from '../flow/state.js';
import { pauseMosaico } from '../flow/pauseMosaico.js';
import { spinSlot } from '../flow/spinSlot.js';
import { giveUp } from '../flow/giveUp.js';
import { cursorMove, cursorSelect, cursorPlace, cursorPick } from './cursorActions.js';
import { barToggle, barMove, barUse, aimMove, aimFire, barCancel } from './barActions.js';

const MOVE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] };
const SELECT = { KeyQ: -1, KeyE: 1, Tab: 1, ShiftLeft: -1, KeyZ: -1, KeyX: 1 };
const PLACE = new Set(['Space', 'Enter', 'NumpadEnter']);

/** Teclas con la barra de potenciadores o una diana activas. Devuelve si la tecla se usó. */
function boostKey(c, e) {
  if (c === 'Escape' || c === 'Backspace') return barCancel();
  if (mz.aim) {
    if (MOVE[c]) aimMove(...MOVE[c]);
    else if (PLACE.has(c)) { if (!e.repeat) aimFire(); }
    else return false;
    return true;
  }
  if (MOVE[c] && MOVE[c][1] === 0) barMove(MOVE[c][0]);
  else if (PLACE.has(c)) { if (!e.repeat) barUse(); }
  else if (c === 'KeyF') barToggle();
  else return !!MOVE[c];
  return true;
}

/**
 * Teclado en Mosaico (se adelanta al del juego normal): flechas o WASD mueven la pieza elegida,
 * Q/E, Tab o Z/X la cambian, 1-2-3 eligen hueco, R la gira, Espacio o Intro la colocan, F abre los
 * potenciadores, Esc cancela o pausa y, sin sitio, T termina la partida.
 */
export function bindKeys() {
  addEventListener('keydown', (e) => {
    if (app.screen !== 'mosaico' || !mz.game || e.ctrlKey || e.metaKey || e.altKey) return;
    const c = e.code;
    let done = true;
    if ((mz.aim || mz.bar.on) && !mz.game.over && boostKey(c, e)) done = true;
    else if (c === 'Escape' || c === 'KeyP') pauseMosaico();
    else if (mz.game.stuck && (c === 'KeyT' || c === 'Backspace')) giveUp(); // sin sitio: terminar (como el botón)
    else if (mz.game.over || mz.drag) done = !!(MOVE[c] || SELECT[c] || PLACE.has(c));
    else if (MOVE[c]) cursorMove(...MOVE[c]);
    else if (SELECT[c] !== undefined) { if (!e.repeat) cursorSelect(e.shiftKey && c === 'Tab' ? -1 : SELECT[c]); }
    else if (/^Digit[1-3]$/.test(c)) cursorPick(+c.slice(5) - 1);
    else if (PLACE.has(c)) { if (!e.repeat) cursorPlace(); }
    else if (c === 'KeyR') { if (!e.repeat) spinSlot(); }
    else if (c === 'KeyF') barToggle();
    else done = false;
    if (!done) return;
    setInput('keys');
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
}
