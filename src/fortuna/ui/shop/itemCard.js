import { LINE_PLAYS, EXTRA_PLAYS } from '../../config/plays.js';
import { MODS } from '../../config/mods.js';
import { lineValues, extraValues } from '../../score/playValues.js';
import { formatMult } from '../../score/formatMult.js';
import { talismanCard } from '../talismanCard.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { COIN_SVG } from '../coinsHtml.js';
import { esc } from '../esc.js';
import { runaCard } from '../runaCard.js';
import { SOBRES } from '../../config/sobres.js';
import { SELLOS } from '../../config/sellos.js';
import { relicCard } from '../relicCard.js';
import { fusionPartner } from '../../shop/fusionsReady.js';
import { talismanById } from '../../talismans/index.js';

const SERVICES = {
  quitar: { name: 'Quitar una pieza', desc: 'Sácala de tu bolsa para siempre', icon: 'rubble', color: '#ff5c7a' },
  duplicar: { name: 'Duplicar una pieza', desc: 'Otra copia igual, con su mejora', icon: 'twins', color: '#5cff9d' },
};

/** Lo que gana una jugada al subir de nivel, en texto. */
function levelUpText(play, level) {
  if (LINE_PLAYS[play]) { const a = lineValues(play, level), b = lineValues(play, level + 1); return `${a.pts} × ${a.mult} → ${b.pts} × ${b.mult}`; }
  const a = extraValues(play, level), b = extraValues(play, level + 1);
  return EXTRA_PLAYS[play].perStep ? `por paso: ×${formatMult(a.x - 1)} → ×${formatMult(b.x - 1)}` : `×${formatMult(a.x)} → ×${formatMult(b.x)}`;
}

const priceBtn = (it, i, coins) => `<button class="btn small fbuy" data-buy="${i}" ${it.sold || coins < it.price ? 'disabled' : ''}>${it.sold ? 'Comprado' : `${COIN_SVG}${it.price}`}</button>`;

/** Tarjeta de un artículo del escaparate con su botón de compra. */
export function itemCard(it, i, run) {
  const btn = priceBtn(it, i, run.coins);
  if (it.k === 'talisman') {
    const f = !it.sold && fusionPartner(run, it.id), note = f ? `Se funde con tu ${talismanById(f.a === it.id ? f.b : f.a).name} en ${talismanById(f.id).name}` : '';
    return talismanCard(it.id, { ed: it.ed, stk: it.stk, extra: btn, attrs: it.sold ? 'data-sold' : '', note });
  }
  if (it.k === 'reliquia') return relicCard(it.id, { extra: btn, attrs: it.sold ? 'data-sold' : '' });
  if (it.k === 'runa') return runaCard(it.id, { extra: btn, attrs: it.sold ? 'data-sold' : '' });
  if (it.k === 'sobre') {
    const s = SOBRES[it.kind];
    return `<div class="ft fitem sobre" style="--tc:${s.color}"${it.sold ? ' data-sold' : ''}><span class="ft-ico">${talismanIcon(s.icon)}</span>
      <span class="ft-text"><b class="ft-name">${esc(s.name)}</b><small class="ft-rar">Sobre</small><small class="ft-desc">${esc(s.desc)}</small></span>${btn}</div>`;
  }
  if (it.k === 'prisma') {
    const lv = run.levels[it.play] || 1, name = (LINE_PLAYS[it.play] || EXTRA_PLAYS[it.play]).name;
    return `<div class="ft fitem prism" style="--tc:#a98bff"${it.sold ? ' data-sold' : ''}><span class="ft-ico">${talismanIcon('gem')}</span>
      <span class="ft-text"><b class="ft-name">Prisma: ${esc(name)}</b><small class="ft-rar">Nivel ${lv} → ${lv + 1}</small><small class="ft-desc">${levelUpText(it.play, lv)}</small></span>${btn}</div>`;
  }
  const s = it.op === 'mejorar' ? { name: `Mejorar: ${MODS[it.mod].name}`, desc: MODS[it.mod].desc, icon: 'jewel', color: MODS[it.mod].color }
    : it.op === 'sellar' ? { name: SELLOS[it.seal].name, desc: SELLOS[it.seal].desc, icon: 'safe', color: SELLOS[it.seal].color } : SERVICES[it.op];
  return `<div class="ft fitem serv" style="--tc:${s.color}"${it.sold ? ' data-sold' : ''}><span class="ft-ico">${talismanIcon(s.icon)}</span>
    <span class="ft-text"><b class="ft-name">${esc(s.name)}</b><small class="ft-rar">Eliges la pieza</small><small class="ft-desc">${esc(s.desc)}</small></span>${btn}</div>`;
}
