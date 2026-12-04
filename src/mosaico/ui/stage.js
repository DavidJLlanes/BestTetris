import { $ } from '../../util/dom.js';
import { computeLayout } from '../render/computeLayout.js';
import { placeBar } from './boost/placeBar.js';
import { placeCoach } from '../tutorial/placeCoach.js';

const st = { canvas: null, ctx: null, key: '', dpr: 1 };

/**
 * Lienzo de Mosaico ajustado al hueco de la pantalla (recalcula el reparto si cambia el tamaño)
 * y coloca el marcador donde le toca. Devuelve { ctx, dpr, layout }.
 */
export function stage(mz) {
  if (!st.canvas) { st.canvas = $('mz-stage'); st.ctx = st.canvas.getContext('2d'); }
  const root = $('mosaico');
  const w = root.clientWidth, h = root.clientHeight, size = mz.game ? mz.game.size : 8;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const key = `${w}x${h}@${dpr}#${size}`;
  if (key !== st.key && w && h) {
    st.key = key; st.dpr = dpr;
    st.canvas.width = Math.round(w * dpr); st.canvas.height = Math.round(h * dpr);
    mz.layout = computeLayout(w, h, size);
    const { hud, wide } = mz.layout;
    const s = $('mz-hud').style;
    s.left = `${hud.x}px`; s.top = `${hud.y}px`; s.width = `${hud.w}px`; s.height = `${hud.h}px`;
    root.classList.toggle('mz-wide', wide);
    placeBar(root, mz.layout);
    placeCoach(mz.layout);
    root.style.setProperty('--mz-cell', `${mz.layout.cell}px`);
  }
  return { ctx: st.ctx, dpr: st.dpr, layout: mz.layout };
}
