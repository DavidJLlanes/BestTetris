import { $ } from '../../../util/dom.js';
import { DESAFIOS } from '../../config/desafios.js';
import { getMeta } from '../../run/fortunaStore.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { esc } from '../esc.js';

/** Lista de desafíos con su botón para jugarlo y la marca de los completados. */
export function renderChallenges() {
  const done = new Set(getMeta().challenges || []);
  $('fch-kicker').textContent = `${done.size} de ${DESAFIOS.length} completados`;
  $('fch-grid').innerHTML = DESAFIOS.map((d) => `<div class="ft fchal${done.has(d.id) ? ' done' : ''}" style="--tc:${d.color}">
    <span class="ft-ico">${talismanIcon(d.icon)}</span>
    <span class="ft-text"><b class="ft-name">${esc(d.name)}</b><small class="ft-rar">${done.has(d.id) ? 'Completado ✓' : 'Desafío'}</small><small class="ft-desc">${esc(d.desc)}</small></span>
    <button class="btn small" data-chall="${d.id}">Jugar</button></div>`).join('');
}
