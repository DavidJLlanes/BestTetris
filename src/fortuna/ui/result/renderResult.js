import { $ } from '../../../util/dom.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { GUARDIANS } from '../../config/guardians.js';
import { COIN_SVG } from '../coinsHtml.js';
import { esc } from '../esc.js';
import { runCode } from '../../daily/seedCode.js';
import { BOLSAS } from '../../config/bolsas.js';
import { talismanById } from '../../talismans/index.js';

const row = (k, v, i) => `<li style="--d:${0.25 + i * 0.22}s"><span>${esc(k)}</span><b>${v}</b></li>`;

/** Pantalla del final de una ronda: superada (con las monedas), la victoria final o el fin de la partida. */
export function renderResult(r) {
  const panel = $('ov-fresult');
  panel.classList.toggle('won', r.won);
  panel.classList.toggle('final', !!r.final);
  const g = r.guardian && GUARDIANS[r.guardian];
  const roundName = g ? g.name : `Ronda ${r.ronda + 1}`;
  $('fr-kicker').textContent = `Sala ${r.sala} · ${roundName}`;
  $('fr-score').innerHTML = `<b>${formatNumber(r.score)}</b><small>de ${formatNumber(r.target)}</small>`;
  const s = r.run.stats;
  const up = r.mastered || [];
  $('fr-mastery').hidden = !up.length;
  $('fr-mastery').textContent = up.length ? `★ Maestría: ${up.map((m) => `${(talismanById(m.id) || {}).name} sube a ${'★'.repeat(m.stars)}`).join(' · ')}. Te costará${up.length > 1 ? 'n' : ''} menos en la tienda.` : '';
  const end = r.final || !r.won, bi = BOLSAS.findIndex((b) => b.id === r.run.bolsaId);
  $('fr-share').hidden = !end || !!r.run.tutorial || !!r.run.challenge || bi < 0; // los desafíos y el tutorial no tienen código de reto
  if (!$('fr-share').hidden) $('fr-code').textContent = runCode(r.run, bi);
  if (r.final) {
    $('fr-title').textContent = '¡Fortuna completa!';
    $('fr-rows').innerHTML = [['Rondas superadas', s.rounds], ['Guardianes vencidos', s.bosses], ['Mejor jugada', formatNumber(s.bestPlay)], ['Monedas ganadas', s.coins]].map(([k, v], i) => row(k, v, i)).join('');
    const endless = !r.run.challenge; // un desafío termina aquí (como en el inicio, que no ofrece seguir)
    $('fr-note').textContent = !endless ? 'Desafío completado.' : s.bestName ? `Tu mejor jugada fue ${s.bestName}. Puedes seguir sin fin: cada sala pide más.` : 'Puedes seguir sin fin: cada sala pide más.';
    $('fr-next').textContent = endless ? 'Seguir sin fin' : 'Volver a Fortuna';
  } else if (r.won) {
    $('fr-title').textContent = g ? `¡${g.name} vencido!` : '¡Ronda superada!';
    $('fr-rows').innerHTML = [...r.reward.rows.map(([k, v]) => [k, `${COIN_SVG}${v < 0 ? `−${-v}` : `+${v}`}`]), ['Tienes', `${COIN_SVG}${r.run.coins}`]].map(([k, v], i) => row(k, v, i)).join('');
    $('fr-note').textContent = r.result.bestPlay ? `Mejor jugada: ${r.result.bestName} · ${formatNumber(r.result.bestPlay)}` : '';
    $('fr-next').textContent = 'Ir a la tienda';
  } else {
    $('fr-title').textContent = 'Se acabó la suerte';
    $('fr-rows').innerHTML = [['Llegaste a', `Sala ${r.sala} · ${esc(roundName)}`], ['Rondas superadas', s.rounds], ['Mejor jugada', formatNumber(s.bestPlay)], ['Talismanes', r.run.talismans.length]].map(([k, v], i) => row(k, v, i)).join('');
    $('fr-note').textContent = s.bestName ? `Tu mejor jugada: ${s.bestName}.` : 'Ninguna jugada esta vez: busca dobles y triples, pagan mucho más.';
    $('fr-next').textContent = 'Nueva partida';
  }
}
