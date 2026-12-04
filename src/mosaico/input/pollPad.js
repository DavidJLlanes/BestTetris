import { PAD_MENU, MENU_REPEAT } from '../../config/controls.js';
import { readPad, button } from '../../input/gamepad/readPad.js';
import { setInput } from '../../input/setInput.js';
import { mz } from '../flow/state.js';
import { pauseMosaico } from '../flow/pauseMosaico.js';
import { cursorMove, cursorSelect, cursorPlace } from './cursorActions.js';

const held = {};
let rep = 0;
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };

/** Mando en Mosaico: cruceta o stick mueven (con repetición), LB/RB cambian de pieza, A coloca, Start pausa. */
export function pollPad(dt, entering = false) {
  const gp = readPad();
  if (!gp) return;
  const x = gp.axes[0] || 0, y = gp.axes[1] || 0, d = 0.5;
  const st = {
    up: button(gp, PAD_MENU.up) || y < -d, down: button(gp, PAD_MENU.down) || y > d,
    left: button(gp, PAD_MENU.left) || x < -d, right: button(gp, PAD_MENU.right) || x > d,
    a: button(gp, 0), lb: button(gp, 4) || button(gp, 2), rb: button(gp, 5) || button(gp, 3), start: button(gp, 9) || button(gp, 8),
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
    for (const k of Object.keys(DIRS)) if (edge(k) || (repeat && st[k])) cursorMove(...DIRS[k]);
    if (edge('lb')) cursorSelect(-1);
    if (edge('rb')) cursorSelect(1);
    if (edge('a')) cursorPlace();
  }
  Object.assign(held, st);
}
