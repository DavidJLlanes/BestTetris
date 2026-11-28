import { $ } from '../util/dom.js';
import { CATEGORIES, ACHIEVEMENTS } from '../achievements/registry.js';
import { TIERS } from '../achievements/tiers.js';
import { RARITY } from '../progress/rarity.js';
import { getUnlocked } from '../storage/achievements.js';
import { onOpen } from './overlays.js';

function card(a, date) {
  const tier = TIERS[a.tier];
  const hidden = a.secret && !date;
  return `<div class="trophy ${date ? 'got' : 'locked'}" style="--tier:${tier.color}">
    <span class="trophy-icon">${hidden ? '?' : `<img src="assets/achievements/${a.id}.webp" alt="" loading="lazy">`}</span>
    <span class="trophy-text"><b>${hidden ? 'Logro secreto' : a.name}</b><small>${hidden ? 'Sigue jugando para descubrirlo' : a.desc}</small></span>
    <span class="trophy-tier" style="color:${RARITY[a.tier].color}">${date ? date : RARITY[a.tier].name}</span>
  </div>`;
}

/** Vitrina de trofeos: anillo de progreso total, categorías con su barra y los que faltan como siluetas. */
export function bindTrophiesPanel() {
  onOpen('ov-trophies', () => {
    const got = getUnlocked();
    const count = ACHIEVEMENTS.filter((a) => got[a.id]).length;
    const points = ACHIEVEMENTS.filter((a) => got[a.id]).reduce((n, a) => n + TIERS[a.tier].points, 0);
    const total = ACHIEVEMENTS.reduce((n, a) => n + TIERS[a.tier].points, 0);
    const frac = count / ACHIEVEMENTS.length;
    $('trophy-summary').innerHTML = `
      <span class="trophy-ring" style="--p:${frac.toFixed(3)}"><b>${Math.round(frac * 100)}%</b></span>
      <span class="trophy-count"><b>${count}</b><small>de ${ACHIEVEMENTS.length} logros</small><em>${points} de ${total} puntos</em></span>`;
    $('trophy-list').innerHTML = CATEGORIES.map((c) => {
      const n = c.list.filter((a) => got[a.id]).length;
      return `<section class="trophy-cat"><h4>${c.name} <small>${n}/${c.list.length}</small><i class="cat-bar"><em style="transform:scaleX(${(n / c.list.length).toFixed(3)})"></em></i></h4>
        <div class="trophy-grid">${c.list.map((a) => card(a, got[a.id])).join('')}</div></section>`;
    }).join('');
  });
}
