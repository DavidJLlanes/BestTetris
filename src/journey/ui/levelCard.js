import { $ } from '../../util/dom.js';
import { pushOverlay } from '../../ui/overlays.js';
import { getJourney } from '../progress/journeyStore.js';
import { lockReason } from '../progress/unlocks.js';
import { fuelNow } from '../progress/fuel.js';
import { goalOf } from '../goals/list.js';
import { challengeText } from '../challenges/list.js';
import { ruleTags } from '../mode/ruleTags.js';
import { tramoOf } from '../catalog.js';
import { formatNumber } from '../../util/formatNumber.js';
import { formatTime } from '../../util/formatTime.js';
import { drawArt } from './drawArt.js';
import { renderBag } from './bagPicker.js';
import { TERMS } from '../../ui/glossary/terms.js';
import { GOAL_TERM, CHALLENGE_TERM, explainNew } from './levelTerms.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
let current = null;
export const cardLevel = () => current;

const kicker = (l) => (l.kind === 'event' ? 'Lluvia de estrellas · solo esta semana'
  : l.kind === 'hidden' ? `Constelación oculta · ${tramoOf(l).name}`
    : `${l.kind === 'boss' ? 'Jefe' : 'Constelación'} ${l.num} de 48 · ${tramoOf(l).name}`);

const term = (id, text) => `<button type="button" class="gl-link" data-term="${id}">${text}</button>`;
const mins = (ms) => Math.max(1, Math.ceil(ms / 60000));

/** Qué hacer sin combustible, con cada palabra explicable y el modo calma a un toque. */
function noFuelText(next) {
  return `Te has quedado sin ${term('fuel', 'combustible')}: se recarga 1 depósito cada 15 minutos${next ? ` (el siguiente en ${mins(next)} min)` : ''}.
    También puedes comprarlo con ${term('stardust', 'polvo estelar')} en un ${term('shop', 'planeta tienda')}, o jugar sin gastarlo en ${term('calm', 'modo calma')}.
    <button type="button" class="btn small jc-calm" id="jc-calm">☾ Activar modo calma</button>`;
}

/** Ficha de una constelación: dibujo, historia, objetivo, retos de estrella, reglas, marca y poderes. */
export function openLevelCard(level, { layer = true } = {}) {
  fillCard(level);
  pushOverlay('ov-jlevel', { layer });
  requestAnimationFrame(() => drawCard(level));
}

/** Vuelve a pintar la ficha abierta (por ejemplo, al activar el modo calma desde ella). */
export function refreshLevelCard() { if (current) fillCard(current); }

const drawCard = (level) => {
  const p = getJourney(), e = p.levels[level.id] || { stars: 0 };
  drawArt($('jc-art'), level, e.stars > 0 && !(lockReason(level, p) && level.kind === 'hidden'));
};

function fillCard(level) {
  current = level;
  const p = getJourney(), e = p.levels[level.id] || { stars: 0, best: 0, plays: 0 };
  const lock = lockReason(level, p);
  const hiddenLocked = lock && level.kind === 'hidden';
  $('jc-kicker').textContent = kicker(level);
  $('jc-name').textContent = hiddenLocked ? 'Constelación oculta' : level.sky.name;
  $('jc-story').textContent = hiddenLocked ? 'Un desvío secreto lleva hasta ella.' : level.sky.story;
  const goalTerm = GOAL_TERM[level.spec.goal.type];
  $('jc-goal').innerHTML = esc(goalOf(level.spec.goal).text(level.spec.goal))
    + (goalTerm ? `<button type="button" class="jc-what" data-term="${goalTerm}"><i aria-hidden="true">?</i>${esc(TERMS[goalTerm].name)}</button>` : '');
  $('jc-stars').innerHTML = [['Objetivo cumplido', e.stars >= 1, 'stars'], ...level.challenges.map((c, i) => [challengeText(c), e.stars >= i + 2, CHALLENGE_TERM[c.type]])]
    .map(([t, on, term]) => `<li class="${on ? 'on' : ''}"><i>★</i>${term ? `<button type="button" class="jc-t" data-term="${term}">${esc(t)}</button>` : esc(t)}</li>`).join('');
  const tags = ruleTags(level);
  $('jc-tags').innerHTML = tags.map(([i, t, term]) => `<button type="button" data-term="${term}"><b>${i}</b>${esc(t)}<i aria-hidden="true">?</i></button>`).join('');
  $('jc-best').innerHTML = e.plays ? `Tu mejor marca: <b>${formatNumber(e.best)}</b>${e.time ? ` · mejor tiempo <b>${formatTime(e.time)}</b>` : ''}` : '';
  $('jc-best').hidden = !e.plays;
  renderBag(p);
  $('jc-bag').hidden = !!lock;
  const fuel = fuelNow(p);
  $('jc-lock').hidden = !lock && (p.calm || fuel.n > 0);
  if (lock) $('jc-lock').textContent = lock;
  else $('jc-lock').innerHTML = noFuelText(fuel.next);
  $('jc-play').disabled = !!lock || (!p.calm && fuel.n <= 0);
  $('jc-play').innerHTML = p.calm ? 'Despegar <small>☾ modo calma: sin gastar combustible</small>'
    : fuel.n > 0 ? `Despegar <small>⛽ gasta 1 de ${fuel.n} · se devuelve si ganas</small>` : 'Despegar <small>⛽ sin combustible</small>';
  explainNew(hiddenLocked ? [] : [goalTerm, ...tags.map((t) => t[2])]);
}
