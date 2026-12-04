import { $ } from '../../../util/dom.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { getMeta } from '../../run/fortunaStore.js';
import { RISKS } from '../../config/risks.js';
import { BOLSAS, bolsaById } from '../../config/bolsas.js';
import { desafioById } from '../../config/desafios.js';
import { talismanById } from '../../talismans/index.js';
import { talismanCard } from '../talismanCard.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { esc } from '../esc.js';
import { historyRow } from './historyRow.js';

const tile = (k, v) => `<div class="fst-tile"><small>${k}</small><b>${v}</b></div>`;

/** Récords de Fortuna: marcas, victorias por riesgo y bolsa, favoritos y últimas partidas. */
export function renderStats() {
  const m = getMeta(), hist = m.history || [];
  $('fst-kicker').textContent = `${m.runs || 0} ${m.runs === 1 ? 'partida' : 'partidas'} · ${m.wins || 0} ${m.wins === 1 ? 'victoria' : 'victorias'}`;
  $('fst-tiles').innerHTML = tile('Mejor sala', m.bestSala || '—') + tile('Mejor jugada', formatNumber(m.bestPlay || 0))
    + tile('Desafíos', `${(m.challenges || []).length}/6`) + tile('Monedas ganadas', formatNumber(m.coinsTotal || 0));
  $('fst-risks').innerHTML = RISKS.map((r) => { const n = (m.winsByRisk || {})[r.n] || 0; return `<span class="fst-risk${n ? ' on' : ''}" title="${esc(r.name)}"><b>${r.n}</b><small>${n}</small></span>`; }).join('');
  $('fst-bolsas').innerHTML = BOLSAS.map((b) => { const n = (m.winsByBolsa || {})[b.id] || 0; return `<span class="fst-bolsa${n ? ' on' : ''}" style="--bc:${b.color}"><b>${esc(b.name)}</b><small>${n}</small></span>`; }).join('');
  const fav = Object.entries(m.usedCount || {}).filter(([id]) => talismanById(id)).sort((a, b) => b[1] - a[1]).slice(0, 6);
  $('fst-fav').innerHTML = fav.map(([id, n]) => talismanCard(id, { extra: `<em class="fst-uses">${n}×</em>` })).join('')
    || '<p class="f-note">Aún no hay favoritos: se cuentan los talismanes que llevas al acabar cada partida.</p>';
  $('fst-hist').innerHTML = hist.map((e) => historyRow(e, { bolsaById, desafioById, talismanById, talismanIcon })).join('')
    || '<p class="f-note">Cuando acabes tu primera partida aparecerá aquí.</p>';
}
