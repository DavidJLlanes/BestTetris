import { ALBUM_SIZE } from '../../config/album.js';
import { albumCards } from '../../album/albumCards.js';
import { cardSvg } from './cardSvg.js';
import { COIN_ICON } from '../boost/boostIcons.js';

/** Filas del resultado con los cromos nuevos, las monedas por repetidos y el premio del álbum. */
export function albumRows(a) {
  if (!a) return [];
  const cards = albumCards(a.key);
  const out = a.cards.map((k, j) => `<li class="mo-card" style="--i:${6 + j}"><span>${cardSvg(cards[k], k, true)}Cromo nuevo: ${cards[k].name}</span><b>${k + 1}/${ALBUM_SIZE}</b></li>`);
  if (a.extra) out.push(`<li class="mo-coins" style="--i:9"><span>Cromos de más (álbum lleno)</span><b>+${a.extra}${COIN_ICON}</b></li>`);
  if (a.prize) out.push(`<li class="mo-coins" style="--i:10"><span>¡Álbum del mes completo!</span><b>+${a.prize}${COIN_ICON}</b></li>`);
  return out;
}
