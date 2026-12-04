import { $ } from '../../../util/dom.js';
import { dailyKey } from '../../daily/dailyKey.js';
import { dailySetup } from '../../daily/dailySetup.js';
import { bolsaById } from '../../config/bolsas.js';
import { esc } from '../esc.js';

const DATE = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' });

/** Tarjeta de la Fortuna del día en el inicio: bolsa y riesgo de hoy, tu marca de hoy y tu racha. */
export function renderDaily(meta) {
  const key = dailyKey(), d = dailySetup(key), b = bolsaById(d.bolsaId), today = (meta.dailyBest || {})[key];
  const streak = meta.dailyLast === key || meta.dailyLast === dailyKey(-1) ? meta.dailyStreak || 0 : 0;
  const mark = today ? `${today.won ? '✓ Completada' : `Hoy llegaste a la sala ${today.sala}`}` : 'Aún no la has jugado';
  $('f-daily').style.setProperty('--bc', b.color);
  $('f-daily').innerHTML = `<div class="fd-main"><small>Fortuna del día · ${esc(DATE.format(new Date()))}</small>
    <b>Bolsa ${esc(b.name)} · Riesgo ${d.risk}</b><small>${mark}${streak ? ` · racha de ${streak} ${streak === 1 ? 'día' : 'días'}` : ''}</small></div>
    <button class="btn small primary" id="f-daily-go">${today ? 'Otra vez' : 'Jugar'}</button>`;
}
