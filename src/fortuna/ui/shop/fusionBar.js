import { fusionsReady } from '../../shop/fusionsReady.js';
import { talismanById } from '../../talismans/index.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { FUSION_PRICE } from '../../config/balance.js';
import { COIN_SVG } from '../coinsHtml.js';
import { esc } from '../esc.js';

/** Botones para fundir los talismanes que ya casan (vacío si no hay ninguna fusión posible). */
export function fusionBar(run) {
  return fusionsReady(run).map((r) => {
    const f = talismanById(r.id), a = talismanById(r.a), b = talismanById(r.b);
    return `<button class="f-fuse" style="--tc:${f.color}" data-fuse="${r.id}" ${run.coins < FUSION_PRICE ? 'disabled' : ''}>
      <span class="ff-ico">${talismanIcon(f.icon)}</span>
      <span class="ff-text"><small>Fusión: ${esc(a.name)} + ${esc(b.name)}</small><b>${esc(f.name)}</b><small>Hace lo de los dos en un solo hueco, y además ×1,5</small></span>
      <span class="ff-price">${COIN_SVG}${FUSION_PRICE}</span></button>`;
  }).join('');
}
