import { $ } from '../../../util/dom.js';
import { getRun } from '../../run/fortunaStore.js';
import { roundTarget } from '../../run/roundTarget.js';
import { roundPieces } from '../../run/roundPieces.js';
import { guardianFor } from '../../run/guardianFor.js';
import { GUARDIANS } from '../../config/guardians.js';
import { ROUND_REWARD, SALAS } from '../../config/balance.js';
import { riskRules } from '../../config/risks.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { coinsHtml, COIN_SVG } from '../coinsHtml.js';
import { renderMine } from '../renderMine.js';
import { esc } from '../esc.js';
import { renderRunas } from '../renderRunas.js';
import { valeFor } from '../../run/valeFor.js';
import { valeById } from '../../config/vales.js';
import { relicList } from '../relicList.js';
import { desafioById } from '../../config/desafios.js';
import { contractFor } from '../../contratos/contractFor.js';

/** Una de las tres rondas de la sala: pasada, la de ahora o por venir. */
function roundCard(run, i) {
  const gid = i === 2 ? guardianFor(run, run.sala) : null, gd = gid && GUARDIANS[gid];
  const state = i < run.ronda ? 'done' : i === run.ronda ? 'now' : 'next';
  const reward = i === 2 && riskRules(run.risk).bossNoReward ? 0 : ROUND_REWARD[i];
  const k = contractFor(run, run.sala, i);
  const head = gd ? `<span class="fr-ico" style="--gc:${gd.color}">${talismanIcon(gd.icon)}</span><b>${esc(gd.name)}</b>${gd.grand ? '<em class="fround-grand">Gran guardián</em>' : ''}` : `<b>Ronda ${i + 1}</b>`;
  return `<div class="fround ${state}${gd ? ' boss' : ''}${gd && gd.grand ? ' grand' : ''}" style="${gd ? `--gc:${gd.color}` : ''}">
    ${state === 'now' ? '<em class="fround-tag">Ahora</em>' : state === 'done' ? '<em class="fround-tag">✓</em>' : ''}
    <span class="fround-head">${head}</span>
    ${gd ? `<small class="fround-rule">${esc(gd.rule)}</small>` : ''}
    ${k && state !== 'done' ? `<small class="fround-contract"><b>Contrato</b> ${esc(k.text(roundTarget(run, run.sala, i)))} · ${COIN_SVG}+${k.reward}</small>` : ''}
    <span class="fround-target"><small>Objetivo</small><b>${formatNumber(roundTarget(run, run.sala, i))}</b></span>
    <span class="fround-meta"><span>${roundPieces(run, gid)} piezas</span><span class="fround-reward">${COIN_SVG}+${reward}</span></span>
  </div>`;
}

/** Pantalla de la sala. */
export function renderSala() {
  const run = getRun();
  if (!run) return;
  $('fs-title').textContent = `Sala ${run.sala}`;
  const ch = run.challenge && desafioById(run.challenge);
  $('fs-kicker').textContent = run.endless ? 'Sin fin · cada sala pide más' : run.daily ? `de ${SALAS} · Fortuna del día · Riesgo ${run.risk}` : ch ? `de ${SALAS} · Desafío: ${ch.name}` : `de ${SALAS} · Riesgo ${run.risk}`;
  $('fs-coins').innerHTML = coinsHtml(run.coins);
  const total = Math.max(SALAS, run.sala);
  $('fs-path').innerHTML = Array.from({ length: total }, (_, i) => `<i class="${i + 1 < run.sala ? 'done' : i + 1 === run.sala ? 'now' : ''}"></i>`).join('');
  $('fs-rounds').innerHTML = [0, 1, 2].map((i) => roundCard(run, i)).join('');
  renderMine($('fs-mine'), run, { slotsEl: $('fs-slots') });
  renderRunas($('fs-runas'), run, $('fs-runa-slots'));
  const vid = run.tutorial ? null : valeFor(run), v = vid && valeById(vid), skip = $('fs-skip');
  skip.hidden = !v;
  if (v) skip.innerHTML = `<span class="ft-ico" style="--tc:${v.color}">${talismanIcon(v.icon)}</span><span class="fs-skip-text"><small>Sáltate esta ronda y llévate</small><b>${esc(v.name)}</b><small>${esc(v.desc)}</small></span><button class="btn small ghost" id="fs-skip-go">Saltar</button>`;
  const hasRelics = !!(run.relics && run.relics.length);
  $('fs-relics-h').hidden = $('fs-relics').hidden = !hasRelics;
  if (hasRelics) $('fs-relics').innerHTML = relicList(run);
  $('fs-note').textContent = '';
  $('fs-play').textContent = run.ronda === 2 ? 'Enfrentarse al guardián' : `Jugar la ronda ${run.ronda + 1}`;
}
