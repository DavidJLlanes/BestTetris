import { $ } from '../../../util/dom.js';
import { on } from '../../../app/bus.js';
import { talismanCard } from '../talismanCard.js';
import { playsRows } from '../plays/renderPlays.js';
import { esc } from '../esc.js';

/** En PC, los paneles de abajo enseñan tus talismanes con su efecto y la tabla de jugadas. */
export function bindFortunaSide() {
  on('gameStart', ({ game }) => {
    if (!game.hooks.fortuna) return;
    const run = game.custom.run;
    $('fside-tal').innerHTML = run.talismans.map((t) => talismanCard(t.id, { v: t.v, ed: t.ed, stk: t.stk, left: t.left })).join('') || '<p class="f-note">Aún no tienes talismanes: se compran en la tienda entre rondas.</p>';
    $('fside-plays').innerHTML = playsRows(run.levels).map((r) => `<div class="fp-row${r.lv > 1 ? ' up' : ''}"><span class="fp-name"><b>${esc(r.name)}</b></span><span class="fp-lv">${r.lv}</span><span class="fp-val">${r.short}</span></div>`).join('');
  });
}
