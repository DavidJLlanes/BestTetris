import { $ } from '../../../util/dom.js';
import { getRun } from '../../run/fortunaStore.js';
import { LINE_PLAYS, EXTRA_PLAYS, BY_LINES } from '../../config/plays.js';
import { lineValues, extraValues } from '../../score/playValues.js';
import { formatMult } from '../../score/formatMult.js';
import { esc } from '../esc.js';

/** Filas de la tabla de jugadas con su nivel (el de la partida en curso, o 1). */
export function playsRows(levels = {}) {
  const lines = BY_LINES.map((id) => {
    const lv = levels[id] || 1, v = lineValues(id, lv);
    const val = `<b class="p">${v.pts}</b> × <b class="m">${v.mult}</b>`;
    return { id, name: LINE_PLAYS[id].name, lv, val, short: val, desc: `${BY_LINES.indexOf(id) + 1} ${id === 'simple' ? 'línea' : 'líneas'} a la vez` };
  });
  const extras = Object.entries(EXTRA_PLAYS).map(([id, e]) => {
    const lv = levels[id] || 1, v = extraValues(id, lv);
    const x = e.perStep ? `×${formatMult(v.x - 1)} por paso` : `×${formatMult(v.x)}`;
    return { id, name: e.name, lv, val: `<b class="p">+${v.pts}</b> · <b class="m">${x}</b>`, short: `<b class="m">${e.perStep ? `+×${formatMult(v.x - 1)}` : `×${formatMult(v.x)}`}</b>`, desc: e.desc };
  });
  return [...lines, ...extras];
}

/** Lista de jugadas para su panel. */
export function renderPlays() {
  const run = getRun();
  const levels = run && run.phase !== 'over' ? run.levels : {};
  $('fp-list').innerHTML = playsRows(levels).map((r) => `<div class="fp-row${r.lv > 1 ? ' up' : ''}"><span class="fp-name"><b>${esc(r.name)}</b><small>${esc(r.desc)}</small></span><span class="fp-lv">Nv ${r.lv}</span><span class="fp-val">${r.val}</span></div>`).join('');
}
