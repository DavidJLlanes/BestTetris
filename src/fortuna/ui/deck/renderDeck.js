import { $ } from '../../../util/dom.js';
import { getRun } from '../../run/fortunaStore.js';
import { PIECE_TYPES, PIECE_NAMES } from '../../config/pieces.js';
import { MODS } from '../../config/mods.js';
import { SELLOS } from '../../config/sellos.js';
import { MIN_DECK } from '../../config/balance.js';
import { pieceSvg } from '../pieceSvg.js';
import { esc } from '../esc.js';
import { ui } from '../../flow/state.js';

const ASK = {
  quitar: 'Toca la pieza que quieres quitar de tu bolsa.',
  duplicar: 'Toca la pieza que quieres duplicar.',
  mejorar: (m) => `Toca la pieza que quieres convertir en ${MODS[m].name.toLowerCase()}.`,
  sellar: (s) => `Toca la pieza a la que quieres poner el ${SELLOS[s].name.toLowerCase()}.`,
};

const seal = (c) => (c.seal ? `<em class="fd-seal" style="--sc:${SELLOS[c.seal].color}" title="${SELLOS[c.seal].name}"></em>` : '');

/** Tu bolsa por columnas de pieza; en modo servicio cada carta es un botón para elegirla. */
export function renderDeck() {
  const run = getRun();
  if (!run) return;
  const s = ui.service, pick = !!s;
  $('fd-kicker').textContent = pick ? 'Elige una pieza' : 'Las piezas que te pueden salir';
  $('fd-count').innerHTML = `<b>${run.deck.length}</b><small>piezas</small>`;
  $('fd-ask').hidden = !pick;
  if (pick) $('fd-ask').textContent = s.op === 'mejorar' ? ASK.mejorar(s.mod) : s.op === 'sellar' ? ASK.sellar(s.seal) : s.op === 'quitar' && run.deck.length <= MIN_DECK ? `Tu bolsa ya está al mínimo (${MIN_DECK}).` : ASK[s.op];
  $('fd-cols').innerHTML = PIECE_TYPES.map((t) => {
    const cards = run.deck.filter((c) => c.t === t);
    const list = cards.map((c) => `<${pick ? 'button' : 'span'} class="fd-card${c.mod ? ` m-${c.mod}` : ''}" data-u="${c.u}" title="${esc(PIECE_NAMES[t])}${c.mod ? ` · ${MODS[c.mod].name}` : ''}${c.seal ? ` · ${SELLOS[c.seal].name}` : ''}">${pieceSvg(t)}${c.mod ? `<i>${MODS[c.mod].name}</i>` : ''}${seal(c)}</${pick ? 'button' : 'span'}>`).join('');
    return `<div class="fd-col"><b class="fd-head">${pieceSvg(t)}<span>${cards.length}</span></b>${list}</div>`;
  }).join('');
  $('fd-legend').innerHTML = Object.entries(MODS).map(([id, m]) => `<span class="m-${id}"><i></i><b>${m.name}</b> ${esc(m.desc)}</span>`).join('')
    + Object.values(SELLOS).map((x) => `<span class="is-seal"><i style="background:${x.color}"></i><b>${x.name}</b> ${esc(x.desc)}</span>`).join('');
  $('fd-done').textContent = pick ? 'Cancelar' : 'Volver';
}
