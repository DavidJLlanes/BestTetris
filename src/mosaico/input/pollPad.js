import { PAD_MENU, MENU_REPEAT } from '../../config/controls.js';
import { readPad, button } from '../../input/gamepad/readPad.js';
import { setInput } from '../../input/setInput.js';
import { mz } from '../flow/state.js';
import { pauseMosaico } from '../flow/pauseMosaico.js';
import { cursorMove, cursorSelect, cursorPlace } from './cursorActions.js';
import { barToggle, barMove, barUse, aimMove, aimFire, barCancel } from './barActions.js';
import { spinSlot } from '../flow/spinSlot.js';
import { giveUp } from '../flow/giveUp.js';

const held = {};
let rep = 0;
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

/**
 * Mando en Mosaico: cruceta o stick mueven (con repetición), LB/RB cambian de pieza, A coloca,
 * Y gira, X abre los potenciadores (izquierda/derecha y A), B cancela (o, sin sitio, termina) y Start pausa.
 */
export function pollPad(dt, entering = false) {
  const gp = readPad();
  if (!gp) return;
  const x = gp.axes[0] || 0, y = gp.axes[1] || 0, d = 0.5;
  const st = {
    up: button(gp, PAD_MENU.up) || y < -d, down: button(gp, PAD_MENU.down) || y > d,
    left: button(gp, PAD_MENU.left) || x < -d, right: button(gp, PAD_MENU.right) || x > d,
    a: button(gp, 0), b: button(gp, 1), x: button(gp, 2), y: button(gp, 3), lb: button(gp, 4), rb: button(gp, 5), start: button(gp, 9) || button(gp, 8),
  };
  if (entering) { Object.assign(held, st); return; } // lo que venía pulsado de un menú no cuenta
  const edge = (k) => st[k] && !held[k];
  const any = Object.keys(st).some(edge);
  if (any) setInput('pad');
  if (edge('start')) pauseMosaico();
  else if (mz.game && !mz.game.over && !mz.drag) {
    const moving = st.up || st.down || st.left || st.right;
    let repeat = false;
    if (moving) { rep += dt; if (rep > MENU_REPEAT.first) { rep -= MENU_REPEAT.next; repeat = true; } } else rep = 0;
    const dirs = Object.keys(DIRS).filter((k) => edge(k) || (repeat && st[k]));
    if (edge('b')) { if (!barCancel() && mz.game.stuck) giveUp(); } // B cancela; sin sitio y sin nada que cancelar, termina
    else if (mz.aim) { dirs.forEach((k) => aimMove(...DIRS[k])); if (edge('a')) aimFire(); }
    else if (mz.bar.on) { dirs.forEach((k) => { if (!DIRS[k][1]) barMove(DIRS[k][0]); }); if (edge('a')) barUse(); if (edge('x')) barToggle(); }
    else {
      dirs.forEach((k) => cursorMove(...DIRS[k]));
      if (edge('lb')) cursorSelect(-1);
      if (edge('rb')) cursorSelect(1);
      if (edge('a')) cursorPlace();
      if (edge('y')) spinSlot();
      if (edge('x')) barToggle();
    }
  }
  Object.assign(held, st);
}
