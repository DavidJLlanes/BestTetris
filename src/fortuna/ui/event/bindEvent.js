import { $ } from '../../../util/dom.js';
import { onOpen, backOverlay } from '../../../ui/overlays.js';
import { playSfx } from '../../../audio/index.js';
import { emit } from '../../../app/bus.js';
import { getRun, getMeta, saveFortuna, inSandbox } from '../../run/fortunaStore.js';
import { chooseEvent } from '../../encrucijadas/chooseEvent.js';
import { encrucijadaById } from '../../config/encrucijadas.js';
import { renderEvent } from './renderEvent.js';
import { openPack } from '../../flow/openPack.js';
import { ui } from '../../flow/state.js';

/** Apunta la encrucijada en las marcas: cuántas has cruzado y cuáles conoces. */
function note(meta, r) {
  if (r.opt >= 0) meta.events = (meta.events || 0) + 1;
  meta.eventsSeen = [...new Set([...(meta.eventsSeen || []), r.event])];
}

/** Toma un camino (o ninguno) y enseña lo que pasó. */
function pick(i) {
  const run = getRun();
  if (!run) return;
  const r = chooseEvent(run, i);
  if (!r.ok) { playSfx('denied'); $('fe-note').textContent = 'Ese camino no se puede tomar ahora'; return; }
  const meta = getMeta(), practice = inSandbox();
  if (!practice) note(meta, r);
  saveFortuna();
  const e = i >= 0 && encrucijadaById(r.event), gamble = e && e.opts[i].gamble;
  playSfx(gamble ? 'fGamble' : i >= 0 ? 'jBuy' : 'ui', { won: !!run.gambleWon });
  emit('fortuna', { kind: 'event', run, meta, event: r.event, opt: r.opt, gambleWon: !!run.gambleWon, practice });
  delete run.gambleWon;
  if (i < 0) { close(run); return; }
  ui.eventOut = r;
  renderEvent();
}

function close(run) {
  ui.eventOut = null;
  backOverlay();
  if (run && run.pack) openPack(run.pack.kind, run.pack.from); // un sobre que esperaba detrás
}

/** Botones de la encrucijada. */
export function bindEvent() {
  onOpen('ov-fevent', () => {
    const run = getRun();
    if (!ui.eventOut && !(run && run.event)) { queueMicrotask(backOverlay); return; } // ya decidida: no se enseña vacía
    renderEvent(); if (!ui.eventOut) playSfx('fEvent');
  });
  $('fe-opts').addEventListener('click', (e) => { const b = e.target.closest('[data-opt]'); if (b) pick(+b.dataset.opt); });
  $('fe-skip').addEventListener('click', () => (ui.eventOut ? (playSfx('ui'), close(getRun())) : pick(-1)));
}
