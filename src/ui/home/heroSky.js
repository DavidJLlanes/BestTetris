import { $ } from '../../util/dom.js';
import { TRAMOS } from '../../journey/tramos.js';

/**
 * Tarjeta «Próxima parada» de la pantalla principal (en horizontal): la constelación por la que
 * vas, dibujada con sus estrellas y sus trazos en los colores de su tramo, con su historia.
 */
export function renderHeroSky(level) {
  const el = $('hero-sky');
  const tramo = TRAMOS[level.tramo] || TRAMOS[0];
  const { stars, lines } = level.sky;
  const seg = lines.map(([a, b]) => `<line x1="${stars[a][0]}" y1="${stars[a][1]}" x2="${stars[b][0]}" y2="${stars[b][1]}"/>`).join('');
  const dots = stars.map(([x, y, m]) => `<circle class="halo" cx="${x}" cy="${y}" r="${3 + m * 2.2}"/><circle cx="${x}" cy="${y}" r="${0.9 + m * 0.7}"/>`).join('');
  el.style.setProperty('--s1', tramo.nebula[0]);
  el.style.setProperty('--s2', tramo.nebula[1]);
  el.innerHTML = `
    <svg class="sky-art" viewBox="-8 -8 116 116" aria-hidden="true">
      <defs><radialGradient id="sky-halo"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <g class="sky-lines">${seg}</g><g class="sky-stars">${dots}</g>
    </svg>
    <span class="sky-text">
      <small>Próxima parada · ${tramo.name}</small>
      <b>${level.num ? `${level.num}. ` : ''}${level.sky.name}${level.kind === 'boss' ? ' <em>Jefe</em>' : ''}</b>
      <span>${level.sky.story}</span>
    </span>`;
}
