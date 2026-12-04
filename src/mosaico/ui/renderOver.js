import { $ } from '../../util/dom.js';
import { formatNumber } from '../../util/formatNumber.js';
import { BARRIOS, LEVEL_COUNT } from '../config/barrios.js';
import { starsHtml } from './map/levelNodeHtml.js';
import { BOOST_ICONS, COIN_ICON } from './boost/boostIcons.js';
import { BOOSTER_GIFT } from '../config/boosters.js';
import { shapeIcon, shapeName } from './shapeIcon.js';

const row = (label, value, i) => `<li style="--i:${i}"><span>${label}</span><b>${value}</b></li>`;
const END = { win: '¡Nivel superado!', pieces: 'Sin piezas', stuck: 'Sin sitio', bomb: 'Ha estallado una bomba' };

/** Resultado de una partida: libre (récord) o de nivel (estrellas y siguiente nivel). */
export function renderOver(g, info) {
  const L = info.level, record = (!L || g.won) && g.score > info.prevBest && g.score > 0; // un nivel perdido no marca récord
  $('ov-mover').classList.toggle('won', !!g.won);
  $('mo-kicker').textContent = L ? `${BARRIOS[L.barrio].name} · Nivel ${L.n}` : 'Sin sitio para más piezas';
  $('mo-title').textContent = L ? END[g.end] : 'Partida libre';
  $('mo-stars').hidden = !L;
  if (L) $('mo-stars').innerHTML = starsHtml(0);
  $('mo-score').textContent = formatNumber(g.score);
  $('mo-best').textContent = record ? '¡Nuevo récord!' : info.prevBest ? `Récord: ${formatNumber(info.prevBest)}` : '';
  $('mo-best').classList.toggle('new', record);
  $('mo-rows').innerHTML = [
    L && row('Piezas que sobran', g.won ? g.piecesLeft : '—', 0),
    row('Líneas limpiadas', g.lines, 1),
    row('Mejor combo', g.bestCombo ? `×${g.bestCombo}` : '—', 2),
    !L && row('Tableros limpios', g.perfects || '—', 3),
    row('Piezas colocadas', g.placed, 4),
    info.coins > 0 && `<li class="mo-coins" style="--i:5"><span>Monedas</span><b>+${info.coins}${COIN_ICON}</b></li>`,
    ...(info.shapes || []).map((id, k) => `<li class="mo-fresh" style="--i:${5 + k}"><span>${shapeIcon(id)}Nueva pieza en la partida libre</span><b>${shapeName(id)}</b></li>`),
    ...(info.fresh || []).map((b, k) => `<li class="mo-fresh" style="--i:${6 + k}"><span>${BOOST_ICONS[b.id]}Nuevo potenciador: ${b.name}</span><b>×${BOOSTER_GIFT}</b></li>`),
  ].filter(Boolean).join('');
  const next = L && g.won && L.n < LEVEL_COUNT;
  $('mo-again').textContent = next ? 'Siguiente nivel' : L ? 'Reintentar' : 'Otra vez';
  $('mo-again').dataset.next = next ? L.n + 1 : '';
  $('mo-retry').hidden = !(L && g.won);
}
