import { $ } from '../../../util/dom.js';
import { on } from '../../../app/bus.js';
import { app } from '../../../app/state.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { previewPlay } from '../../round/previewPlay.js';

let raf = 0, key = '', shown = '';

/** Cada fotograma: si la pieza cambió de sitio, recalcula lo que valdría y lo enseña. */
function frame() {
  raf = 0;
  const g = app.game, box = $('f-preview');
  if (!g || !g.hooks.fortuna || g.over) { box.classList.remove('on'); return; }
  const p = g.cur, c = g.custom;
  const k = p ? `${p.type}${p.x}${p.rot}${g.stats.pieces}${c.fromHold}${g.clearing ? 1 : 0}${c.coins}` : '';
  if (k !== key) {
    key = k;
    const v = previewPlay(g);
    const text = v ? `${v.name}|${formatNumber(v.total)}` : '';
    if (text !== shown) {
      shown = text;
      if (v) { $('fp-name').textContent = v.name; $('fp-total').textContent = `≈ ${formatNumber(v.total)}`; }
      box.classList.toggle('on', !!v);
    }
  }
  raf = requestAnimationFrame(frame);
}

/** Valor de la jugada antes de hacerla: aparece encima del tablero cuando la pieza haría líneas. */
export function bindPreviewView() {
  on('gameStart', ({ game }) => { key = ''; shown = ''; $('f-preview').classList.remove('on'); if (game.hooks.fortuna && !raf) raf = requestAnimationFrame(frame); });
  on('menu', () => $('f-preview').classList.remove('on'));
}
