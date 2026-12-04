import { levelStars } from '../../progress/levelStars.js';
import { levelOpen } from '../../progress/levelOpen.js';
import { buildLevel } from '../../levels/buildLevel.js';

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.6 6.4 19.8l1.3-6.2L3 9.3l6.3-.7z" fill="currentColor"/></svg>';
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 10.5V8a4.5 4.5 0 0 1 9 0v2.5M6 10.5h12v9H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>';
const CROWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18.5h16M4.5 16 3 7l5 4 4-7 4 7 5-4-1.5 9z" fill="currentColor"/></svg>';

export const starsHtml = (n, of = 3) => Array.from({ length: of }, (_, i) => `<i class="${i < n ? 'on' : ''}">${STAR}</i>`).join('');

/** Botón de un nivel en el mapa: número, estrellas, candado, corona de jefe y si es el siguiente. */
export function levelNodeHtml(n, current, i) {
  const row = Math.floor(i / 5), col = row % 2 ? 4 - (i % 5) : i % 5; // en zigzag, como un camino
  const L = buildLevel(n), stars = levelStars(n), open = levelOpen(n);
  const cls = ['mz-node', L.boss ? 'boss' : '', open ? '' : 'locked', stars ? 'done' : '', n === current ? 'current' : ''].filter(Boolean).join(' ');
  const label = `Nivel ${n}${L.boss ? ', jefe del barrio' : ''}${open ? (stars ? `, ${stars} estrellas` : '') : ', cerrado'}`;
  return `<button class="${cls}" style="grid-area:${row + 1}/${col + 1}" data-level="${n}" aria-label="${label}"${n === current ? ' autofocus' : ''}><span class="mz-num">${open ? (L.boss ? CROWN : n) : LOCK}</span><span class="mz-stars">${starsHtml(stars)}</span></button>`;
}
