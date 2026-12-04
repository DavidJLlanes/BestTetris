import { $ } from '../../../util/dom.js';
import { BARRIOS, LEVELS_PER_BARRIO, LEVEL_COUNT } from '../../config/barrios.js';
import { totalStars } from '../../progress/totalStars.js';
import { nextLevel } from '../../progress/nextLevel.js';
import { levelOpen } from '../../progress/levelOpen.js';
import { skylineSvg } from './skylineSvg.js';
import { levelNodeHtml } from './levelNodeHtml.js';
import { mapState } from './mapState.js';
import { pathSvg } from './pathSvg.js';
import { VENUES } from '../../config/venues.js';
import { venueLit } from '../../progress/venueLit.js';

const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.7 5.8 6.3.7-4.7 4.3 1.3 6.2L12 16.6 6.4 19.8l1.3-6.2L3 9.3l6.3-.7z" fill="currentColor"/></svg>';

/** Mapa del barrio elegido: su silueta (más luces cuantas más estrellas y locales encendidos), progreso y los 25 niveles. */
export function renderMap() {
  const b = mapState.barrio, B = BARRIOS[b];
  const from = b * LEVELS_PER_BARRIO + 1, to = from + LEVELS_PER_BARRIO - 1;
  const stars = totalStars(from, to), max = LEVELS_PER_BARRIO * 3;
  const open = levelOpen(from);
  const card = $('mz-barrio');
  card.style.setProperty('--ba', B.a); card.style.setProperty('--bb', B.b);
  card.classList.toggle('locked', !open);
  const on = VENUES.map((_, k) => venueLit(b, k)), n = on.filter(Boolean).length;
  const lit = open ? 0.06 + (stars / max) * 0.6 + (n / VENUES.length) * 0.3 : 0;
  const sky = () => { const r = $('mz-sky').getBoundingClientRect(); $('mz-sky').innerHTML = skylineSvg(b, lit, r.width ? r.height / r.width : 0.4); }; // los letreros se ven en la pantalla de iluminar
  sky();
  requestAnimationFrame(sky); // el dibujo se hace a la medida del hueco ya visible (sin recortes ni vacíos)
  $('mz-bname').textContent = B.name;
  $('mz-bline').textContent = open ? B.line : `Se abre al superar el nivel ${from - 1}`;
  $('mz-bkicker').textContent = `Barrio ${b + 1} de ${BARRIOS.length}`;
  $('mz-bstars').innerHTML = `${STAR}<b>${stars}</b>/${max}`;
  $('mz-bbar').style.setProperty('--k', stars / max);
  $('mz-light').hidden = !open;
  $('mz-light-n').textContent = `${n}/${VENUES.length}`;
  $('mz-light').classList.toggle('full', n === VENUES.length);
  $('mz-bprev').disabled = b === 0;
  $('mz-bnext').disabled = b === BARRIOS.length - 1;
  const current = nextLevel();
  const nodes = [];
  for (let n = from; n <= to; n++) nodes.push(levelNodeHtml(n, current, n - from));
  const grid = $('mz-levels');
  grid.innerHTML = pathSvg(Math.max(0, Math.min(LEVELS_PER_BARRIO, current - from))) + nodes.join('');
  grid.style.setProperty('--ba', B.a); grid.style.setProperty('--bb', B.b);
  $('mz-hub-best').innerHTML = `<span class="mz-total">${STAR}<b>${totalStars()}</b>/${LEVEL_COUNT * 3}</span>`;
}
