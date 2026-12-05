import { $ } from '../util/dom.js';
import { CATEGORIES, ACHIEVEMENTS } from '../achievements/registry.js';
import { TIERS } from '../achievements/tiers.js';
import { RARITY } from '../progress/rarity.js';
import { getUnlocked } from '../storage/achievements.js';
import { onOpen } from './overlays.js';
import { trophyProgress } from './trophyProgress.js';
import { trophyArtUrl } from './trophyArtUrl.js';

const ART_INDEX = new Map(ACHIEVEMENTS.map((a, i) => [a.id, i]));

function card(a, date) {
  const tier = TIERS[a.tier];
  const hidden = a.secret && !date;
  const progress = !date && !hidden && trophyProgress(a);
  const index = ART_INDEX.get(a.id);
  return `<button type="button" class="trophy ${date ? 'got' : 'locked'}" data-trophy="${a.id}" data-tier="${a.tier}" style="--tier:${tier.color}" aria-label="Ver trofeo: ${hidden ? 'Logro secreto' : a.name}">
    <span class="trophy-icon${hidden ? '' : ' art'}"${hidden ? '' : ` style="--x:-${(index % 16) * 36}px;--y:-${Math.floor(index / 16) * 36}px"`}>${hidden ? '?' : ''}</span>
    <span class="trophy-text"><b>${hidden ? 'Logro secreto' : a.name}</b><small>${hidden ? 'Sigue jugando para descubrirlo' : a.desc}</small>${progress ? `<small class="trophy-progress">${progress.have}/${progress.need}${progress.unit || ''}</small>` : ''}</span>
    <span class="trophy-tier">${RARITY[a.tier].name}</span>
  </button>`;
}

/** Vitrina de trofeos: anillo de progreso total, categorías con su barra y los que faltan como siluetas. */
export function bindTrophiesPanel() {
  const detail = $('trophy-detail');
  const state = $('trophy-state'), category = $('trophy-category'), rarity = $('trophy-rarity');
  category.insertAdjacentHTML('beforeend', CATEGORIES.map((c, i) => `<option value="${i}">${c.name}</option>`).join(''));
  const renderList = () => {
    const got = getUnlocked();
    const groups = CATEGORIES.map((c, i) => ({ c, i, list: c.list.filter((a) => {
      if (category.value !== 'all' && +category.value !== i) return false;
      if (rarity.value !== 'all' && a.tier !== rarity.value) return false;
      if (state.value === 'got') return !!got[a.id];
      if (state.value === 'missing') return !got[a.id];
      if (state.value === 'near') {
        const p = !got[a.id] && !a.secret && trophyProgress(a);
        return p && p.have > 0 && p.have < p.need;
      }
      return true;
    }) })).filter(({ list }) => list.length);
    $('trophy-list').innerHTML = groups.length ? groups.map(({ c, list }) => {
      const n = list.filter((a) => got[a.id]).length;
      return `<section class="trophy-cat"><h4>${c.name} <small>${n}/${list.length}</small><i class="cat-bar"><em style="transform:scaleX(${(n / list.length).toFixed(3)})"></em></i></h4>
        <div class="trophy-grid">${list.map((a) => card(a, got[a.id])).join('')}</div></section>`;
    }).join('') : '<p class="trophy-empty">No hay trofeos con estos filtros. Prueba otra combinación.</p>';
  };
  [state, category, rarity].forEach((el) => el.addEventListener('change', renderList));
  $('trophy-detail-close').addEventListener('click', () => detail.close());
  detail.addEventListener('click', (e) => { if (e.target === detail) detail.close(); });
  $('trophy-list').addEventListener('click', (e) => {
    const entry = e.target.closest('[data-trophy]');
    if (!entry) return;
    const a = ACHIEVEMENTS.find((item) => item.id === entry.dataset.trophy);
    const got = getUnlocked()[a.id];
    detail.dataset.tier = a.tier;
    detail.style.setProperty('--tier', TIERS[a.tier].color);
    $('trophy-detail-img').src = trophyArtUrl(a.id);
    $('trophy-detail-img').alt = `Ilustración de ${a.name}`;
    $('trophy-detail-rarity').textContent = `${TIERS[a.tier].name} · ${RARITY[a.tier].name}`;
    $('trophy-detail-name').textContent = a.name;
    $('trophy-detail-condition').textContent = a.desc;
    const p = !got && !a.secret && trophyProgress(a);
    $('trophy-detail-status').textContent = got ? `Desbloqueado · ${got}` : p ? `En camino · ${p.have}/${p.need}${p.unit || ''}` : 'Aún por desbloquear';
    detail.showModal();
  });
  onOpen('ov-trophies', () => {
    const got = getUnlocked();
    const count = ACHIEVEMENTS.filter((a) => got[a.id]).length;
    const points = ACHIEVEMENTS.filter((a) => got[a.id]).reduce((n, a) => n + TIERS[a.tier].points, 0);
    const total = ACHIEVEMENTS.reduce((n, a) => n + TIERS[a.tier].points, 0);
    const frac = count / ACHIEVEMENTS.length;
    $('trophy-summary').innerHTML = `
      <span class="trophy-ring" style="--p:${frac.toFixed(3)}"><b>${Math.round(frac * 100)}%</b></span>
      <span class="trophy-count"><b>${count}</b><small>de ${ACHIEVEMENTS.length} logros</small><em>${points} de ${total} puntos</em></span>`;
    renderList();
  });
}
