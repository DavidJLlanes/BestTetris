import { $ } from '../../../util/dom.js';
import { getRun } from '../../run/fortunaStore.js';
import { rerollPrice } from '../../shop/rollShop.js';
import { sellPrice } from '../../shop/talismanPrice.js';
import { talismanById } from '../../talismans/index.js';
import { roundTarget } from '../../run/roundTarget.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { coinsHtml, COIN_SVG } from '../coinsHtml.js';
import { renderMine } from '../renderMine.js';
import { itemCard } from './itemCard.js';
import { ui } from '../../flow/state.js';
import { renderRunas } from '../renderRunas.js';
import { relicList } from '../relicList.js';
import { fusionBar } from './fusionBar.js';

/** Escaparate de la tienda, tus talismanes (para vender) y lo que viene después. */
export function renderShop() {
  const run = getRun();
  if (!run || !run.shop) return;
  const nextSala = run.ronda === 2 ? run.sala + 1 : run.sala, nextRonda = run.ronda === 2 ? 0 : run.ronda + 1;
  $('fh-kicker').textContent = `Después: sala ${nextSala} · ${nextRonda === 2 ? 'guardián' : `ronda ${nextRonda + 1}`} · ${formatNumber(roundTarget(run, nextSala, nextRonda))} puntos`;
  $('fh-coins').innerHTML = coinsHtml(run.coins);
  const items = run.shop.items.map((it, i) => [it, itemCard(it, i, run)]);
  $('fh-tal').innerHTML = items.filter(([it]) => it.k === 'talisman').map(([, h]) => h).join('') || '<p class="f-note">No quedan talismanes nuevos por ahora.</p>';
  $('fh-prism').innerHTML = items.filter(([it]) => it.k === 'prisma').map(([, h]) => h).join('');
  $('fh-serv').innerHTML = items.filter(([it]) => it.k === 'service').map(([, h]) => h).join('');
  $('fh-packs').innerHTML = items.filter(([it]) => it.k === 'sobre' || it.k === 'runa').map(([, h]) => h).join('');
  $('fh-relic').innerHTML = items.filter(([it]) => it.k === 'reliquia').map(([, h]) => h).join('') || '<p class="f-note">Ya tienes la reliquia de esta sala. En la siguiente habrá otra.</p>';
  $('fh-relics').innerHTML = relicList(run);
  renderRunas($('fh-runas'), run, $('fh-runa-slots'));
  const price = rerollPrice(run);
  $('fh-reroll').innerHTML = `Cambiar ${COIN_SVG}${price}`;
  $('fh-reroll').disabled = run.coins < price;
  if (ui.sellSlot != null && !run.talismans[ui.sellSlot]) ui.sellSlot = null;
  renderMine($('fh-mine'), run, { slotsEl: $('fh-slots'), selectable: true, sel: ui.sellSlot });
  const t = ui.sellSlot != null && talismanById(run.talismans[ui.sellSlot].id);
  $('fh-sell').disabled = !t;
  $('fh-sell').innerHTML = t ? `Vender ${COIN_SVG}${sellPrice(run, t, run.talismans[ui.sellSlot].ed)}` : 'Vender';
  $('fh-fuse').innerHTML = fusionBar(run);
  $('fh-next').textContent = run.tutorial ? 'Terminar tutorial' : 'Siguiente ronda';
  $('fh-sell-note').textContent = run.talismans.length ? (t ? `${t.name} seleccionado.` : 'Toca un talismán para venderlo. Se aplican de izquierda a derecha.') : '';
}
