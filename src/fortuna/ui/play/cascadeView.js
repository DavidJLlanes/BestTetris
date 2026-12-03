import { $ } from '../../../util/dom.js';
import { on } from '../../../app/bus.js';
import { app } from '../../../app/state.js';
import { playSfx } from '../../../audio/index.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { formatMult } from '../../score/formatMult.js';
import { beatStep } from '../../audio/beatStep.js';
import { popChip } from './talismanBar.js';
import { getMeta } from '../../run/fortunaStore.js';

const el = {};
let cur = null, raf = 0;

/** Altura de la nota de un paso: sube con el multiplicador (escala logarítmica). */
const pitch = (mult, k) => Math.min(16, Math.round(Math.log2(Math.max(1, mult)) * 2.2) + Math.min(k, 3));

function bump(node) { node.classList.remove('bump'); void node.offsetWidth; node.classList.add('bump'); }

/** Enseña un paso: los puntos y el mult nuevos, su texto y su nota. */
function show(s, k) {
  el.pts.textContent = formatNumber(s.pts);
  el.mult.textContent = formatMult(s.mult);
  if (s.kind === 'base') { el.name.textContent = s.label; el.step.textContent = ''; bump(el.name); }
  else { el.step.textContent = s.label; bump(el.step); }
  bump(s.kind === 'blocks' ? el.pts : el.mult);
  if (s.kind === 'talisman') { popChip(s.slot, s.label); playSfx('fTal', { i: pitch(s.mult, k) }); }
  else playSfx('fNote', { i: pitch(s.mult, k) });
  if (s.breaks) playSfx('fBreak');
  if (/moneda/.test(s.label)) playSfx('fCoin');
}

/** Cada fotograma mientras dura: revela los pasos según el tiempo de juego (va con la cámara lenta). */
function frame() {
  raf = 0;
  const g = app.game;
  if (!cur || !g || g !== cur.game) { hide(); return; }
  const t = g.time - cur.at - cur.wait;
  const k = Math.floor(t / cur.step);
  while (cur.shown < Math.min(k + 1, cur.steps.length)) { cur.shown++; show(cur.steps[cur.shown - 1], cur.shown - 1); }
  if (k >= cur.steps.length && !cur.done) {
    cur.done = true;
    el.total.textContent = formatNumber(cur.total);
    el.box.classList.add('total');
    playSfx('fTotal', { i: pitch(cur.mult, 2) });
  }
  if (k >= cur.steps.length + 2) { hide(); return; }
  raf = requestAnimationFrame(frame);
}

function hide() {
  cur = null;
  el.box.classList.remove('on', 'total');
  setTimeout(() => { if (!cur) el.box.hidden = true; }, 260);
}

/**
 * Cascada de Fortuna sobre el tablero: nombre de la jugada, puntos × mult y cada paso (jugadas
 * extra, mejoras, talismanes) al compás de la canción, con su nota cada vez más aguda, y el total.
 */
export function bindCascadeView() {
  for (const [k, id] of Object.entries({ box: 'f-cascade', name: 'fk-name', pts: 'fk-pts', mult: 'fk-mult', step: 'fk-step', total: 'fk-total' })) el[k] = $(id);
  on('fortunaPlay', ({ cascade, game }) => {
    const c = game.custom, fast = getMeta().fast;
    const { step, wait } = fast ? { step: 0.11, wait: 0 } : beatStep();
    c.holdT += wait + (cascade.steps.length + 2) * (step - c.step); // la ronda espera a que acabe
    c.step = step;
    cur = { game, steps: cascade.steps, total: cascade.total, mult: cascade.mult, at: game.time, wait, step, shown: 0, done: false };
    el.total.textContent = '';
    el.step.textContent = '';
    el.box.hidden = false;
    el.box.classList.remove('total');
    void el.box.offsetWidth;
    el.box.classList.add('on');
    if (!raf) raf = requestAnimationFrame(frame);
  });
  on('menu', () => { if (cur) hide(); });
}
