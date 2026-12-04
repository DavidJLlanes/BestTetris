import { app } from '../../app/state.js';
import { setInput } from '../../input/setInput.js';
import { mz } from '../flow/state.js';
import { pauseMosaico } from '../flow/pauseMosaico.js';
import { cursorMove, cursorSelect, cursorPlace, cursorPick } from './cursorActions.js';

const MOVE = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], KeyA: [-1, 0], KeyD: [1, 0], KeyW: [0, -1], KeyS: [0, 1] };
const SELECT = { KeyQ: -1, KeyE: 1, Tab: 1, ShiftLeft: -1, KeyZ: -1, KeyX: 1 };
const PLACE = new Set(['Space', 'Enter', 'NumpadEnter']);

/**
 * Teclado en Mosaico (se adelanta al del juego normal): flechas o WASD mueven la pieza elegida,
 * Q/E, Tab o Z/X la cambian, 1-2-3 eligen hueco, Espacio o Intro la colocan, Esc o P pausan.
 */
export function bindKeys() {
  addEventListener('keydown', (e) => {
    if (app.screen !== 'mosaico' || !mz.game || e.ctrlKey || e.metaKey || e.altKey) return;
    const c = e.code;
    let done = true;
    if (c === 'Escape' || c === 'KeyP') pauseMosaico();
    else if (mz.game.over || mz.drag) done = !!(MOVE[c] || SELECT[c] || PLACE.has(c));
    else if (MOVE[c]) cursorMove(...MOVE[c]);
    else if (SELECT[c] !== undefined) { if (!e.repeat) cursorSelect(e.shiftKey && c === 'Tab' ? -1 : SELECT[c]); }
    else if (/^Digit[1-3]$/.test(c)) cursorPick(+c.slice(5) - 1);
    else if (PLACE.has(c)) { if (!e.repeat) cursorPlace(); }
    else done = false;
    if (!done) return;
    setInput('keys');
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);
}
