import { ALBUM_SIZE, ALBUM_PRIZE, EXTRA_CARD } from '../config/album.js';
import { getMosaico, saveMosaico } from '../store/mosaicoStore.js';
import { earnCoins } from '../store/earnCoins.js';
import { albumKey } from './albumKey.js';
import { albumHave } from './albumHave.js';

/**
 * Da `n` cromos del álbum de este mes. Los que no caben se cambian por monedas y, si se completa,
 * llega el premio. Devuelve { key, cards: [índices nuevos], extra, prize }.
 */
export function giveCards(n) {
  const key = albumKey(), have = albumHave(key), d = getMosaico();
  const fit = Math.max(0, Math.min(n, ALBUM_SIZE - have)), extra = (n - fit) * EXTRA_CARD;
  d.album = { ...(d.album || {}), [key]: have + fit };
  let prize = 0;
  if (have + fit === ALBUM_SIZE && !(d.albumDone || {})[key]) { d.albumDone = { ...(d.albumDone || {}), [key]: 1 }; prize = ALBUM_PRIZE; }
  saveMosaico();
  earnCoins(extra + prize);
  return { key, cards: Array.from({ length: fit }, (_, i) => have + i), extra, prize };
}
