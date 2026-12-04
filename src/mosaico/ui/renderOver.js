import { $ } from '../../util/dom.js';
import { formatNumber } from '../../util/formatNumber.js';

const row = (label, value, i) => `<li style="--i:${i}"><span>${label}</span><b>${value}</b></li>`;

/** Resultado de una partida de Mosaico. */
export function renderOver(g, prevBest) {
  const record = g.score > prevBest && g.score > 0;
  $('mo-kicker').textContent = 'Sin sitio para más piezas';
  $('mo-title').textContent = 'Partida libre';
  $('mo-score').textContent = formatNumber(g.score);
  $('mo-best').textContent = record ? '¡Nuevo récord!' : `Récord: ${formatNumber(prevBest)}`;
  $('mo-best').classList.toggle('new', record);
  $('mo-rows').innerHTML = [
    row('Líneas limpiadas', g.lines, 0),
    row('Mejor combo', g.bestCombo ? `×${g.bestCombo}` : '—', 1),
    row('Tableros limpios', g.perfects || '—', 2),
    row('Piezas colocadas', g.placed, 3),
  ].join('');
}
