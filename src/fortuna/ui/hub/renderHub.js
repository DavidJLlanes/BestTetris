import { $ } from '../../../util/dom.js';
import { BOLSAS } from '../../config/bolsas.js';
import { RISKS } from '../../config/risks.js';
import { getRun, getMeta } from '../../run/fortunaStore.js';
import { bolsaOpen } from '../../unlock/bolsaOpen.js';
import { riskOpen } from '../../unlock/riskOpen.js';
import { trophyName } from '../trophyName.js';
import { pieceSvg } from '../pieceSvg.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { esc } from '../esc.js';
import { ui } from '../../flow/state.js';
import { renderDaily } from '../daily/renderDaily.js';
import { DESAFIOS, desafioById } from '../../config/desafios.js';
import { challengesOpen, CHALLENGES_AT } from '../../unlock/challengesOpen.js';

const LIVE = new Set(['intro', 'shop', 'play']);

/** Tarjeta de la partida en curso (si la hay) para continuarla. */
function renderContinue(run) {
  const box = $('f-continue');
  const won = !!run && run.phase === 'won' && !run.challenge && !run.tutorial; // ganada y sin seguir: aún puede ir sin fin
  box.hidden = !run || !(LIVE.has(run.phase) || won);
  if (box.hidden) return;
  const b = BOLSAS.find((x) => x.id === run.bolsaId), ch = run.challenge && desafioById(run.challenge);
  box.innerHTML = `<div><small>${run.daily ? `Fortuna del día en curso · ${esc(b ? b.name : '')} · Riesgo ${run.risk}` : ch ? `Desafío en curso · ${esc(ch.name)}` : `${won ? 'Partida ganada' : 'Partida en curso'} · ${esc(b ? b.name : '')} · Riesgo ${run.risk}`}</small>
    <b>${won ? '¡Fortuna completa! Puedes seguir sin fin' : `Sala ${run.sala}${run.endless ? ' (sin fin)' : ''} · ${run.ronda === 2 ? 'Guardián' : `Ronda ${run.ronda + 1}`}`}</b></div>
    <button class="btn primary" id="f-resume" autofocus>${won ? 'Seguir sin fin' : 'Continuar'}</button>`;
}

/** Botón de desafíos: cuántos llevas, o qué falta para abrirlos. */
function renderChallengeButton(meta) {
  const open = challengesOpen(meta), done = (meta.challenges || []).length, el = $('f-chall');
  el.classList.toggle('locked', !open);
  $('f-stats').innerHTML = `<span><b>Récords</b><small>${meta.history && meta.history.length ? `Mejor sala ${meta.bestSala || 0} · ${meta.wins || 0} ${meta.wins === 1 ? 'victoria' : 'victorias'}` : 'Tus partidas y estadísticas'}</small></span><i aria-hidden="true">›</i>`;
  el.innerHTML = `<span><b>Desafíos</b><small>${open ? `Partidas con reglas fijas · ${done} de ${DESAFIOS.length} completados` : `Se abren al llegar a la sala ${CHALLENGES_AT}`}</small></span><i aria-hidden="true">›</i>`;
}

/** Inicio de Fortuna: continuar, elegir bolsa y riesgo, y lo conseguido hasta ahora. */
export function renderHub() {
  const run = getRun(), meta = getMeta();
  renderContinue(run);
  renderChallengeButton(meta);
  renderDaily(meta);
  if (!bolsaOpen(BOLSAS.find((b) => b.id === ui.bolsa))) ui.bolsa = 'clasica';
  if (!riskOpen(ui.risk, meta)) ui.risk = 1;
  $('f-bolsas').innerHTML = BOLSAS.map((b) => {
    const open = bolsaOpen(b), on = b.id === ui.bolsa;
    const pieces = Object.entries(b.counts).map(([t, n]) => `<span class="fb-p">${pieceSvg(t)}<i>${n}</i></span>`).join('');
    return `<button class="fbolsa${on ? ' on' : ''}${open ? '' : ' locked'}" role="radio" aria-checked="${on}" data-bolsa="${b.id}" style="--bc:${b.color}">
      <b>${esc(b.name)}</b><small>${open ? esc(b.desc) : `Se abre con el trofeo «${esc(trophyName(b.unlock))}»`}</small><span class="fb-pieces">${pieces}</span></button>`;
  }).join('');
  $('f-risks').innerHTML = RISKS.map((r) => {
    const open = riskOpen(r.n, meta), on = r.n === ui.risk;
    return `<button class="frisk${on ? ' on' : ''}${open ? '' : ' locked'}" role="radio" aria-checked="${on}" data-risk="${r.n}" aria-label="${r.name}">${r.n}</button>`;
  }).join('');
  const r = RISKS[ui.risk - 1];
  $('f-risk-rule').textContent = riskOpen(ui.risk, meta) ? `${r.name}: ${r.n > 1 ? `${r.rule}, y todo lo de los riesgos anteriores.` : r.rule}` : `Gana una partida con riesgo ${r.n - 1} para abrirlo.`;
  $('f-hub-best').innerHTML = meta.bestSala ? `<small>Mejor</small><b>Sala ${meta.bestSala}</b>${meta.wins ? `<small>${meta.wins} ${meta.wins === 1 ? 'victoria' : 'victorias'}</small>` : `<small>jugada ${formatNumber(meta.bestPlay)}</small>`}` : '';
  $('f-learn').hidden = !!meta.tutorialDone;
  $('f-start').textContent = run && LIVE.has(run.phase) ? 'Empezar otra partida' : 'Nueva partida';
}
