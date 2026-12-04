import { $ } from '../../../util/dom.js';
import { formatNumber } from '../../../util/formatNumber.js';
import { BARRIOS } from '../../config/barrios.js';
import { STAR_LEFT } from '../../core/level/starsFor.js';
import { levelStars } from '../../progress/levelStars.js';
import { getMosaico } from '../../store/mosaicoStore.js';
import { starsHtml } from '../map/levelNodeHtml.js';
import { presetSvg } from './presetSvg.js';
import { goalText } from './goalText.js';
import { MECHANICS } from '../../config/mechanics.js';
import { COLORS } from '../../../config/colors.js';
import { dayName, dailyBadge, dailyRule } from '../daily/dailyText.js';

/** Ficha del nivel (o del reto del día) antes de jugar: tablero de salida, objetivos, piezas y cómo se ganan las estrellas. */
export function renderLevel(L) {
  const n = L.n, B = BARRIOS[L.barrio];
  const card = $('ov-mlevel').querySelector('.mzlevel');
  card.style.setProperty('--ba', B.a); card.style.setProperty('--bb', B.b);
  $('ml-kicker').textContent = L.daily ? `Reto del día · ${dayName(L.daily)}` : L.boss ? `${B.name} · Jefe del barrio` : `${B.name} · ${L.index + 1} de 25`;
  $('ml-title').textContent = L.daily ? 'Reto del día' : `Nivel ${n}`;
  const stars = L.daily ? 0 : levelStars(n), best = (getMosaico().levelBest || {})[n];
  $('ml-best').innerHTML = L.daily ? dailyBadge() : stars ? `<span class="mz-stars">${starsHtml(stars)}</span>${best ? `<small>${formatNumber(best)}</small>` : ''}` : '';
  $('ml-board').innerHTML = presetSvg(L.size, L.preset, L.tiles);
  $('ml-goals').innerHTML = L.goals.map((g) => `<li>${g.color ? `<i class="ml-swatch" style="--c:${COLORS[g.color][0]}"></i>` : ''}${goalText(g)}</li>`).join('');
  const intro = L.intro && MECHANICS[L.intro];
  $('ml-intro').hidden = !intro;
  if (intro) $('ml-intro').innerHTML = `<b>Novedad: ${intro.name}</b><span>${intro.intro}</span>`;
  $('ml-facts').innerHTML = `<span><b>${L.pieces}</b> piezas</span><span><b>${L.spins}</b> ${L.spins === 1 ? 'giro' : 'giros'}</span><span><b>${L.size}×${L.size}</b> tablero</span>`;
  const two = Math.ceil(L.pieces * STAR_LEFT[0]), three = Math.ceil(L.pieces * STAR_LEFT[1]);
  $('ml-starsrule').textContent = L.daily ? dailyRule() : `Gana con 1 estrella. 2 si te sobran ${two} piezas, 3 si te sobran ${three}.`;
}
