import { $ } from '../util/dom.js';
import { formatTime } from '../util/formatTime.js';
import { formatNumber } from '../util/formatNumber.js';
import { rollCounter } from './rollCounter.js';
import { app } from '../app/state.js';

/** Marcador lateral. Solo toca el DOM cuando un valor cambia, para no forzar repintados. */
const els = {};
const last = {};

const BUMP = new Set(['level', 'lines']); // los puntos saltan una vez al sumar, no en cada paso del rodillo
let scoreTarget = null;
let gem = null;
let holdBtn = null;
const rollScore = rollCounter(); // los puntos suben rodando

/** Cambia una cifra; las que suben dan un pequeño salto (los números se sienten vivos). */
function set(key, value) {
  if (last[key] === value) return;
  const grew = last[key] !== undefined && BUMP.has(key);
  last[key] = value;
  const el = els[key];
  el.textContent = value;
  if (grew) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
}

export function bindHud() {
  for (const k of ['score', 'level', 'lines', 'time', 'best']) els[k] = $(`s-${k}`);
  gem = $('s-gem');
  holdBtn = document.querySelector('#touch .t-hold');
}

export function updateHud(g) {
  if (!g) return;
  const mode = g.hooks;
  if (scoreTarget !== g.score) {
    const grew = scoreTarget !== null && g.score > scoreTarget;
    scoreTarget = g.score;
    if (grew) { const el = els.score; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }
  set('score', formatNumber(app.settings.calm ? g.score : rollScore(g.score)));
  const h = mode.hud; // un modo puede usar las casillas para lo suyo (Fortuna: objetivo, monedas, sala)
  set('level', h ? h.level(g) : g.rules.levelUp ? String(g.level) : '—');
  set('lines', mode.progress ? mode.progress(g) : g.rules.goalLines ? `${g.lines}/${g.rules.goalLines}` : String(g.lines));
  const per = g.rules.linesPerLevel || 10;
  const fill = h ? String(Math.round(h.fill(g) * 100) / 100) : g.rules.levelUp ? String(Math.round(((g.lines % per) / per) * 100) / 100) : '0';
  if (last.gem !== fill) { last.gem = fill; gem.style.setProperty('--p', fill); }
  const remaining = g.rules.timeLimit ? Math.max(0, g.rules.timeLimit - g.time) : g.time;
  set('time', h ? h.time(g) : formatTime(remaining, mode.record === 'time'));
  if (h) set('best', h.best(g));
  // Reserva solo se puede usar una vez por pieza (o nada, en modos sin reserva): el botón se apaga
  const holdOff = g.holdUsed || !g.rules.hold || (g.rules.holdLimit != null && g.stats.holds >= g.rules.holdLimit);
  if (holdBtn && last.holdOff !== holdOff) { last.holdOff = holdOff; holdBtn.classList.toggle('used', holdOff); }
}

export function setBest(text) { set('best', text); }
