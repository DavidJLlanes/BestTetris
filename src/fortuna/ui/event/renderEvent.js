import { $ } from '../../../util/dom.js';
import { getRun } from '../../run/fortunaStore.js';
import { encrucijadaById } from '../../config/encrucijadas.js';
import { talismanIcon } from '../icons/talismanIcons.js';
import { coinsHtml } from '../coinsHtml.js';
import { esc } from '../esc.js';
import { ui } from '../../flow/state.js';

/** Cabecera de la encrucijada: su emblema, nombre y la historia. */
const hero = (e, run, kicker) => `<span class="fe-emblem" style="--tc:${e.color}">${talismanIcon(e.icon)}</span>
  <small class="fe-kicker">${esc(kicker)}</small><h2>${esc(e.name)}</h2><p>${esc(e.desc)}</p><span class="fe-coins">${coinsHtml(run.coins)}</span>`;

/** Un camino como botón (apagado si no se puede tomar). */
const opt = (o, i, run, e) => {
  const off = o.can && !o.can(run);
  return `<button class="fe-opt${o.gamble ? ' gamble' : ''}" style="--tc:${e.color};--d:${0.12 + i * 0.1}s" data-opt="${i}"${off ? ' disabled' : ''}>
    <span class="fe-badge">${o.gamble ? '?' : 'AB'[i]}</span><b>${esc(o.label)}</b><small>${esc(o.desc)}</small>${off ? '<em>Ahora no puedes</em>' : ''}</button>`;
};

/** La encrucijada pendiente, o lo que pasó al elegir un camino. */
export function renderEvent() {
  const run = getRun(), out = ui.eventOut;
  if (!run) return;
  const e = encrucijadaById(out ? out.event : run.event && run.event.id);
  if (!e) return;
  $('ov-fevent').style.setProperty('--tc', e.color);
  $('fe-hero').innerHTML = hero(e, run, out ? 'Hecho' : `Encrucijada · tras la sala ${run.sala}`);
  $('fe-opts').classList.toggle('done', !!out);
  $('fe-opts').innerHTML = out ? `<div class="fe-out"><b>${esc(out.msg)}</b></div>` : e.opts.map((o, i) => opt(o, i, run, e)).join('');
  $('fe-skip').textContent = out ? 'Ir a la tienda' : 'Seguir de largo';
  $('fe-note').textContent = '';
}
