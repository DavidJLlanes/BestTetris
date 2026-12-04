import { formatNumber } from '../../../util/formatNumber.js';
import { esc } from '../esc.js';

const DATE = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' });

/** Una partida del historial: fecha, bolsa o desafío, riesgo, sala, mejor jugada y sus talismanes. */
export function historyRow(e, { bolsaById, desafioById, talismanById, talismanIcon }) {
  const ch = e.challenge && desafioById(e.challenge), b = bolsaById(e.bolsa);
  const what = ch ? `Desafío: ${ch.name}` : `${b.name} · Riesgo ${e.risk}`;
  const icons = (e.tal || []).map((id) => talismanById(id)).filter(Boolean).map((t) => `<i style="--tc:${t.color}" title="${esc(t.name)}">${talismanIcon(t.icon)}</i>`).join('');
  return `<div class="fst-run${e.won ? ' won' : ''}">
    <span class="fst-run-main"><small>${DATE.format(new Date(e.end || e.at))} · ${esc(what)}</small><b>${e.won ? '✓ ' : ''}Sala ${e.sala}</b></span>
    <span class="fst-run-play"><small>${esc(e.bestName || 'Mejor jugada')}</small><b>${formatNumber(e.bestPlay || 0)}</b></span>
    <span class="fst-run-tal">${icons}</span></div>`;
}
