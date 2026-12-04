import { $ } from '../../../util/dom.js';
import { ALBUM_SIZE, ALBUM_PRIZE, STARS_PER_CARD } from '../../config/album.js';
import { albumKey } from '../../album/albumKey.js';
import { albumCards } from '../../album/albumCards.js';
import { albumHave } from '../../album/albumHave.js';
import { COIN_ICON } from '../boost/boostIcons.js';
import { cardSvg } from './cardSvg.js';
import { albumState } from './albumState.js';

const MONTHS = 12; // se pueden mirar los álbumes de hasta un año atrás

/** Álbum de un mes: los 20 cromos (los que faltan, en silueta), progreso y cómo conseguir más. */
export function renderAlbum() {
  const off = albumState.offset, key = albumKey(off), cards = albumCards(key), have = albumHave(key);
  const [y, m] = key.split('-').map(Number);
  const month = new Date(y, m - 1, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  $('ma-kicker').textContent = off === 0 ? 'Álbum de este mes' : 'Álbum de otro mes';
  $('ma-title').textContent = month[0].toUpperCase() + month.slice(1);
  $('ma-side').innerHTML = `<small>Cromos</small><b>${have}/${ALBUM_SIZE}</b>`;
  $('ma-bar').style.setProperty('--k', have / ALBUM_SIZE);
  $('ma-prev').disabled = off <= -MONTHS + 1;
  $('ma-next').disabled = off >= 0;
  const hue = cards[0].hue;
  $('ov-malbum').querySelector('.mzalbum').style.setProperty('--ba', `hsl(${hue} 100% 65%)`);
  $('ov-malbum').querySelector('.mzalbum').style.setProperty('--bb', `hsl(${(hue + 60) % 360} 100% 65%)`);
  $('ma-grid').innerHTML = cards.map((c, i) => `<li class="ma-card${i < have ? ' own' : ''}" title="${i < have ? c.name : 'Por conseguir'}">${cardSvg(c, i, i < have)}<small>${i < have ? c.name : '—'}</small></li>`).join('');
  $('ma-note').innerHTML = have >= ALBUM_SIZE
    ? `¡Completo! Te llevaste ${ALBUM_PRIZE} ${COIN_ICON}. Los cromos de más de este mes se cambian por monedas.`
    : off < 0 ? 'Este mes ya pasó: sus cromos que faltan ya no se pueden conseguir.'
      : `Consigue cromos ganando el reto del día, venciendo jefes de barrio y cada ${STARS_PER_CARD} estrellas. Completo, da ${ALBUM_PRIZE} ${COIN_ICON}.`;
}
