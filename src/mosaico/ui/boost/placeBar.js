import { $ } from '../../../util/dom.js';

const box = (el, r) => { const s = el.style; s.left = `${r.x}px`; s.top = `${r.y}px`; s.width = `${r.w}px`; s.height = r.h ? `${r.h}px` : ''; };

/**
 * Coloca la barra de potenciadores y el aviso de atasco. En vertical la barra va al fondo; en
 * horizontal entra en la columna del marcador, debajo de las tarjetas. El aviso tapa la bandeja
 * (que en ese momento no sirve) y deja el tablero libre para apuntar.
 */
export function placeBar(root, L) {
  const bar = $('mz-boost'), stuck = $('mz-stuck');
  if (L.wide) { if (bar.parentNode !== $('mz-hud')) $('mz-hud').append(bar); bar.removeAttribute('style'); }
  else { if (bar.parentNode !== root) root.append(bar); box(bar, L.bar); }
  const t = L.slots, x = Math.min(...t.map((r) => r.x)), y = Math.min(...t.map((r) => r.y));
  const w = Math.max(...t.map((r) => r.x + r.w)) - x, h = Math.max(...t.map((r) => r.y + r.h)) - y;
  box(stuck, { x: x + 8, y: y + 8, w: w - 16, h: h - 16 });
}
