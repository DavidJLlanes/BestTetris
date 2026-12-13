import { paintGem } from '../../render/sprites/paintGem.js';
import { TERMS } from './terms.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Icono de un término: un hueco para el dibujo de su celda (si lo tiene) o su símbolo. */
export function termIconHtml(id) {
  const t = TERMS[id];
  return t.cell ? `<canvas class="gl-ico" data-cell="${t.cell}" width="64" height="64" aria-hidden="true"></canvas>`
    : `<span class="gl-ico" aria-hidden="true">${esc(t.icon)}</span>`;
}

/** Pinta las celdas de ejemplo que haya dentro de `root` (con el mismo dibujo que en el tablero). */
export function paintTermIcons(root) {
  root.querySelectorAll('canvas.gl-ico[data-cell]').forEach((c) => {
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    paintGem(ctx, 4, 4, c.width - 8, c.dataset.cell);
  });
}

/** Tarjeta de un término: icono, nombre y explicación. */
export function termHtml(id, extra = '') {
  const t = TERMS[id];
  return `${termIconHtml(id)}<div><strong>${esc(t.name)}${extra}</strong><p>${esc(t.text)}</p></div>`;
}
