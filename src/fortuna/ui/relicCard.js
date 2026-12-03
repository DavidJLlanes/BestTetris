import { relicById } from '../reliquias/index.js';
import { talismanIcon } from './icons/talismanIcons.js';
import { esc } from './esc.js';

/** Tarjeta de una reliquia (tienda y sala). extra: html al final (botón); attrs: atributos. */
export function relicCard(id, { extra = '', attrs = '' } = {}) {
  const r = relicById(id);
  if (!r) return '';
  return `<div class="ft fitem relic" style="--tc:${r.color}" ${attrs}><span class="ft-ico">${talismanIcon(r.icon)}</span>
    <span class="ft-text"><b class="ft-name">${esc(r.name)}</b><small class="ft-rar">Reliquia · para toda la partida</small><small class="ft-desc">${esc(r.desc)}</small></span>${extra}</div>`;
}
