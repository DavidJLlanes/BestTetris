import { $ } from '../../../util/dom.js';
import { getRun } from '../../run/fortunaStore.js';
import { SOBRES } from '../../config/sobres.js';
import { LINE_PLAYS, EXTRA_PLAYS } from '../../config/plays.js';
import { talismanCard } from '../talismanCard.js';
import { runaCard } from '../runaCard.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { coinsHtml } from '../coinsHtml.js';
import { esc } from '../esc.js';
import { ui } from '../../flow/state.js';

/** Una carta del sobre, como botón para quedártela. */
function card(c, i, run) {
  const attrs = `data-pick="${i}"`, opts = { tag: 'button', attrs };
  if (c.k === 'talisman') return talismanCard(c.id, { ...opts, ed: c.ed });
  if (c.k === 'runa') return runaCard(c.id, opts);
  const lv = run.levels[c.id] || 1, name = (LINE_PLAYS[c.id] || EXTRA_PLAYS[c.id]).name;
  return `<button class="ft fitem prism" style="--tc:#a98bff" ${attrs}><span class="ft-ico">${talismanIcon('gem')}</span>
    <span class="ft-text"><b class="ft-name">Prisma: ${esc(name)}</b><small class="ft-rar">Nivel ${lv} → ${lv + 1}</small><small class="ft-desc">Sube esta jugada para siempre</small></span></button>`;
}

/** Sobre abierto: sus 3 cartas para elegir una. */
export function renderPack() {
  const run = getRun(), p = ui.pack;
  if (!run || !p) return;
  const s = SOBRES[p.kind];
  $('fp-title').textContent = s.name;
  $('fp-kicker').textContent = p.from === 'vale' ? 'Regalo por saltar la ronda · elige 1' : 'Elige 1';
  $('fp-coins').innerHTML = coinsHtml(run.coins);
  $('fp-cards').style.setProperty('--n', Math.max(1, p.cards.length));
  $('fp-cards').innerHTML = p.cards.map((c, i) => card(c, i, run)).join('') || '<p class="f-note">Este sobre ha salido vacío.</p>';
  $('fp-note').textContent = '';
}
